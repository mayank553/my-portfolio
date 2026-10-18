import { showToast } from "./toast";

/** Copies the email and toasts. If the clipboard is unavailable, selects the text so it can be copied by hand. */
export async function copyEmail(email: string, copiedLabel = "Email copied", fallbackEl?: HTMLElement | null) {
  try {
    await navigator.clipboard.writeText(email);
    showToast(copiedLabel);
  } catch {
    const el = fallbackEl ?? document.querySelector<HTMLElement>("[data-email]");
    if (el) {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    showToast("Selected. Press Ctrl+C to copy");
  }
}
