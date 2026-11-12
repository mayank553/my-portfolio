"use client";

import { copyEmail } from "@/lib/copyEmail";
import { buttonStyles } from "@/components/ui/Button";
import { person, ui } from "@/content/site";

export default function CopyEmailButton() {
  return (
    <button
      type="button"
      className={`${buttonStyles.btn} ${buttonStyles.outline}`}
      onClick={() => copyEmail(person.email)}
    >
      {ui.copyEmail}
    </button>
  );
}
