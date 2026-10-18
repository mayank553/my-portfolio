"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { setLenis } from "@/lib/lenis";

/**
 * Lenis smooth scrolling, off entirely when the user prefers reduced motion.
 * Offsets come from the CSS `scroll-padding-top` on <html>, which Lenis reads.
 */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ autoRaf: true, lerp: 0.12 });
    lenis.current = l;
    setLenis(l);

    // Same-page hash links: take them before Next's Link handler so only Lenis scrolls.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.querySelector<HTMLElement>(url.hash);
      if (!el) return;
      e.preventDefault();
      history.pushState(null, "", url.hash);
      l.scrollTo(el);
      el.focus?.({ preventScroll: true });
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      l.destroy();
      lenis.current = null;
      setLenis(null);
    };
  }, []);

  // After client-side navigation the page height changes: re-measure, then go to the
  // hash target (waiting a few frames for it to render) or to the top.
  useEffect(() => {
    const l = lenis.current;
    if (!l) return;
    const hash = window.location.hash;
    let tries = 0;
    let raf = 0;
    const go = () => {
      l.resize();
      const el = hash ? document.querySelector<HTMLElement>(hash) : null;
      if (hash && !el && tries++ < 30) {
        raf = requestAnimationFrame(go);
        return;
      }
      l.scrollTo(el ?? 0, { immediate: true, force: true });
    };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}
