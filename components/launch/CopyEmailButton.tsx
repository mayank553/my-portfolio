"use client";

import { copyEmail } from "@/lib/copyEmail";
import { person, ui } from "@/content/site";

export default function CopyEmailButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => copyEmail(person.email)}>
      {ui.copyEmail}
    </button>
  );
}
