"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { PALETTE_EVENT } from "@/lib/palette";

// cmdk + Radix + Framer Motion load only when the palette is first asked for.
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

function isTyping(el: EventTarget | null) {
  const t = el as HTMLElement | null;
  return !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
}

/** Listens for `/`, Ctrl/⌘+K and the nav button; mounts the real palette on first use. */
export default function PaletteHost() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;
    const load = () => setLoaded(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isTyping(e.target))) {
        e.preventDefault();
        load();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, load);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, load);
    };
  }, [loaded]);

  return loaded ? <CommandPalette defaultOpen /> : null;
}
