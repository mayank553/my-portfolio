"use client";

import { openPalette } from "@/lib/palette";
import { ui } from "@/content/site";

export default function CommandButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openPalette} aria-haspopup="dialog">
      {ui.command} <kbd aria-hidden="true">/</kbd>
    </button>
  );
}
