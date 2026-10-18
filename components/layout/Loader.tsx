"use client";

import { useEffect } from "react";
import { loader } from "@/content/site";
import styles from "./Loader.module.scss";

// CSS already fades the overlay out at 1.2s from first paint; this only tidies up
const DURATION = 1200;

/**
 * First-visit intro. Shown only when the boot script added `html.intro` before paint
 * (first visit, JS on, motion allowed), so it never flashes and never blocks no-JS readers.
 * Any key, click or scroll skips it.
 */
export default function Loader() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro")) return;
    try {
      localStorage.setItem("intro-seen", "1");
    } catch {}
    const done = () => {
      root.classList.add("intro-out");
      setTimeout(() => root.classList.remove("intro", "intro-out"), 220);
      cleanup();
    };
    const t = setTimeout(done, DURATION);
    const events = ["keydown", "pointerdown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, done, { once: true, passive: true }));
    function cleanup() {
      clearTimeout(t);
      events.forEach((e) => window.removeEventListener(e, done));
    }
    return cleanup;
  }, []);

  return (
    <div className={styles.loader} aria-hidden="true">
      <div className={styles.words}>
        {loader.words.map((w, i) => (
          <span key={w} style={{ "--i": i } as React.CSSProperties}>
            {w}
          </span>
        ))}
      </div>
      <span className={styles.band} />
    </div>
  );
}
