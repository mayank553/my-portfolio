"use client";

import { useEffect, useState } from "react";
import { TOAST_EVENT } from "@/lib/toast";
import styles from "./Toast.module.scss";

/** Polite status toast. CSS-only animation keeps it off the critical JS path. */
export default function Toast() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (e: Event) => {
      setToast({ id: Date.now(), message: (e as CustomEvent<string>).detail });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2400);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {toast && (
        <div key={toast.id} className={styles.toast}>
          <span className={styles.dot} aria-hidden="true" />
          {toast.message}
        </div>
      )}
    </div>
  );
}
