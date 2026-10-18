"use client";

import { useRef } from "react";
import { copyEmail } from "@/lib/copyEmail";
import styles from "./Contact.module.scss";

export default function CopyEmail({ email, copiedLabel }: { email: string; copiedLabel: string }) {
  const textRef = useRef<HTMLSpanElement>(null);

  return (
    <div className={styles.row}>
      <span ref={textRef} className={styles.value} data-email="">
        {email}
      </span>
      <button
        type="button"
        className={styles.copy}
        onClick={() => copyEmail(email, copiedLabel, textRef.current)}
      >
        Copy
      </button>
    </div>
  );
}
