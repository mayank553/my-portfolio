import type Lenis from "lenis";

// Module singleton so the command palette can scroll through Lenis when it is running.
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

/** Smooth-scroll to a selector or y position; falls back to native scrolling. */
export function scrollToTarget(target: string | number) {
  if (instance) {
    instance.scrollTo(target);
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    return;
  }
  document.querySelector(target)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}
