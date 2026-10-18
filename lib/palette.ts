// Tiny event bus so any button can open the command palette without prop drilling.
export const PALETTE_EVENT = "palette:open";

export function openPalette() {
  window.dispatchEvent(new CustomEvent(PALETTE_EVENT));
}
