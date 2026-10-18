"use client";

import { useEffect, useRef, useState, type ElementType, type ComponentPropsWithoutRef } from "react";

type Props<T extends ElementType> = {
  as?: T;
  /** position in a staggered group (× 60ms) */
  i?: number;
} & ComponentPropsWithoutRef<T>;

/**
 * Fade + 12px rise, once. Hidden styles only apply under html.js with motion allowed
 * (globals.scss), so content is readable without JS. State lives in React, so the
 * server HTML and first client render always match.
 */
export default function Reveal<T extends ElementType = "div">({ as, i = 0, className, style, ...rest }: Props<T>) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={[className, inView && "is-in"].filter(Boolean).join(" ") || undefined}
      style={i ? { ...style, "--reveal-i": i } : style}
      {...rest}
    />
  );
}
