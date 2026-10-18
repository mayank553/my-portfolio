"use client";

import { useEffect, useRef } from "react";
import styles from "./Cursor.module.scss";

const INTERACTIVE = "a, button, [role='option'], [cmdk-item], input, label, summary";

/**
 * Small ring that trails the pointer and grows over links. Desktop fine pointers only;
 * never on touch, never with reduced motion. The native cursor stays visible.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !ok.matches) return;

    let x = -100;
    let y = -100;
    let tx = x;
    let ty = y;
    let raf = 0;

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.dataset.visible = "true";
      el.dataset.hover = (e.target as Element)?.closest?.(INTERACTIVE) ? "true" : "false";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => (el.dataset.visible = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ring} className={styles.ring} aria-hidden="true">
      <span />
    </div>
  );
}
