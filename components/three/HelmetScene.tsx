"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import type { RefObject } from "react";
import Helmet from "./Helmet";

type Props = {
  active: boolean;
  scroll: RefObject<number>;
  signal: string;
  still?: boolean;
  onReady?: () => void;
};

/**
 * Procedural chrome helmet. Studio reflections come from Lightformers (no HDR download),
 * so the black lacquer is defined only by its highlights, as in the references.
 * `active` stops the render loop when the hero is off screen.
 */
export default function HelmetScene({ active, scroll, signal, still, onReady }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      // slightly above eye level, so the visor ring reads as a curve
      camera={{ position: [0, 1.1, 6.1], fov: 28 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: still }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
        onReady?.();
      }}
      aria-hidden="true"
    >
      <Environment resolution={512} frames={1}>
        {/* large overhead softbox: the long highlight across the dome */}
        <Lightformer form="rect" intensity={14} position={[0.5, 5, 1.5]} rotation-x={Math.PI / 2} scale={[6, 2.2, 1]} />
        {/* key from front-right */}
        <Lightformer form="rect" intensity={6} position={[4, 1.5, 4]} rotation-y={-Math.PI / 4} scale={[2.2, 4, 1]} />
        {/* thin cool strip far right for an edge line */}
        <Lightformer form="rect" intensity={5} position={[6, 0, -1]} rotation-y={-Math.PI / 2} scale={[0.4, 7, 1]} />
        {/* red rim from the left and behind */}
        <Lightformer form="rect" color={signal} intensity={18} position={[-5, 0.3, -2.5]} rotation-y={Math.PI / 3} scale={[1.2, 7, 1]} />
      </Environment>

      <Helmet scroll={scroll} signal={signal} still={still} />

      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur intensity={1.1} luminanceThreshold={0.85} luminanceSmoothing={0.2} radius={0.75} />
      </EffectComposer>
    </Canvas>
  );
}
