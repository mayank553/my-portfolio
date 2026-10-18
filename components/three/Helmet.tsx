"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

// ---- profile: an ovoid with a narrower jaw, revolved around Y ----
const SEGMENTS = 96;
const VISOR_THETA = 0.43 * Math.PI; // angle from the crown where the visor sits (eye level)

function profilePoint(theta: number) {
  const jaw = THREE.MathUtils.smoothstep(theta, 0.55 * Math.PI, Math.PI);
  const r = Math.sin(theta) * (1 - 0.2 * jaw);
  const y = Math.cos(theta) * 1.15;
  return new THREE.Vector2(r, y);
}

// LatheGeometry wants points ordered bottom → top for outward-facing normals,
// so walk theta from `to` (lower) back to `from` (upper).
function profile(from: number, to: number, steps: number, scale = 1) {
  return Array.from({ length: steps + 1 }, (_, i) =>
    profilePoint(to - ((to - from) * i) / steps).multiplyScalar(scale),
  );
}

type Props = {
  /** 0 → top of hero, 1 → hero scrolled away */
  scroll: RefObject<number>;
  signal: string;
  still?: boolean;
};

const BASE_YAW = 0.85; // three-quarter view, facing toward the portrait
const VISOR_BASE = 1.9;
const IDLE = THREE.MathUtils.degToRad(12);
const FOLLOW = THREE.MathUtils.degToRad(15);

export default function Helmet({ scroll, signal, still = false }: Props) {
  const group = useRef<THREE.Group>(null);
  const visor = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const geo = useMemo(() => {
    const shell = new THREE.LatheGeometry(profile(0, Math.PI, 72), SEGMENTS);
    // visor covers the face only, so the back of the shell stays plain gloss
    const visorArc = Math.PI * 0.9;
    const line = new THREE.LatheGeometry(
      profile(VISOR_THETA - 0.006 * Math.PI, VISOR_THETA + 0.006 * Math.PI, 2, 1.006),
      SEGMENTS,
      -visorArc / 2,
      visorArc,
    );
    return { shell, line };
  }, []);

  const mats = useMemo(() => {
    const shell = new THREE.MeshPhysicalMaterial({
      color: "#141418",
      metalness: 0.6,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1,
    });
    // visor filament: signal colour with a white-hot core, ends fading out along the arc
    const line = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(signal) },
        uHot: { value: new THREE.Color("#ffe2d8") },
        uIntensity: { value: VISOR_BASE },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform vec3 uHot;
        uniform float uIntensity;
        varying vec2 vUv;
        void main() {
          float ends = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          float core = pow(1.0 - abs(vUv.y - 0.5) * 2.0, 2.0);
          vec3 c = mix(uColor, uHot, core * 0.85) * uIntensity * ends;
          gl_FragColor = vec4(c, 1.0);
        }`,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    return { shell, line };
  }, [signal]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(mats).forEach((m) => m.dispose());
    },
    [geo, mats],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const idle = still ? 0 : Math.sin(t * 0.35) * IDLE;
    const followY = still ? 0 : pointer.current.x * FOLLOW;
    const followX = still ? 0 : pointer.current.y * FOLLOW * 0.5;
    const k = 1 - Math.pow(0.04, delta); // frame-rate independent lerp
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, BASE_YAW + idle + followY, k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.06 + followX, k);

    // visor flares briefly as the hero scrolls away
    const p = scroll.current ?? 0;
    const flare = Math.sin(THREE.MathUtils.clamp((p - 0.15) / 0.5, 0, 1) * Math.PI);
    const line = visor.current?.material;
    if (line) line.uniforms.uIntensity.value = VISOR_BASE + flare * 2.5;
  });

  return (
    <group ref={group} rotation={[0.06, BASE_YAW, 0]} scale={[1, 1, 1.08]}>
      <mesh geometry={geo.shell} material={mats.shell} />
      <mesh ref={visor} geometry={geo.line} material={mats.line} />
    </group>
  );
}
