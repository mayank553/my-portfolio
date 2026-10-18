"use client";

import { openPalette } from "@/lib/palette";

export default function CommandButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openPalette} aria-haspopup="dialog">
      Command <kbd aria-hidden="true">/</kbd>
    </button>
  );
}
