import { showToast } from "./toast";
import { ui } from "@/content/site";

/** Copies the email and toasts. If the clipboard is unavailable, selects the text so it can be copied by hand. */
export async function copyEmail(email: string, copiedLabel = ui.emailCopied, fallbackEl?: HTMLElement | null) {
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
    showToast(ui.emailSelected);
  }
}
