"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSignalColor } from "@/lib/signal";
import styles from "./HelmetSlot.module.scss";

const HelmetScene = dynamic(() => import("@/components/three/HelmetScene"), { ssr: false });

type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/** 3D only on capable desktops with motion allowed; everyone else keeps the static render. */
function canRun3D() {
  const nav = navigator as Nav;
  if (window.innerWidth < 768) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) < 4) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function HelmetSlot({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const [mount3D, setMount3D] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const signal = useSignalColor();

  // three.js is ~1 MB: load it on the first sign of a person (pointer, scroll, key),
  // then wait for an idle moment. Until then the identical static render shows.
  useEffect(() => {
    if (!canRun3D()) return;
    const events = ["pointermove", "pointerdown", "wheel", "scroll", "keydown", "touchstart"] as const;
    let idleId = 0;
    const start = () => {
      events.forEach((e) => window.removeEventListener(e, start));
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idleId = ric(() => setMount3D(true), { timeout: 1500 });
    };
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      (window.cancelIdleCallback ?? window.clearTimeout)(idleId);
    };
  }, []);

  // pause rendering off screen
  useEffect(() => {
    const el = wrap.current;
    if (!el || !mount3D) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [mount3D]);

  // scroll progress through the hero: drives the visor flare and the canvas fade
  useEffect(() => {
    const el = wrap.current;
    const hero = el?.closest("section");
    if (!el || !hero || !mount3D) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight)));
      scroll.current = p;
      const fade = 1 - Math.min(1, Math.max(0, (p - 0.5) / 0.35));
      el.style.setProperty("--helmet-fade", fade.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [mount3D]);

  return (
    <div ref={wrap} className={[styles.slot, className].filter(Boolean).join(" ")} aria-hidden="true">
      <Image
        src="/helmet-fallback.webp"
        alt=""
        width={640}
        height={640}
        sizes="(min-width: 1024px) 400px, 40vw"
        className={[styles.fallback, ready && styles.hidden].filter(Boolean).join(" ")}
      />
      {mount3D && (
        <div className={[styles.canvas, ready && styles.shown].filter(Boolean).join(" ")}>
          {/* remount on `bw`: rebuilds reflections in the new colour and keeps the canvas transparent */}
          <HelmetScene key={signal} active={active} scroll={scroll} signal={signal} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
