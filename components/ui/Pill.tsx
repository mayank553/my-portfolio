import type { PillKind } from "@/content/site";
import styles from "./Pill.module.scss";

export default function Pill({ label, kind }: { label: string; kind: PillKind }) {
  return (
    <span className={`${styles.pill} ${styles[kind]}`}>
      {kind === "shipped" && <span className={styles.dot} aria-hidden="true" />}
      {label}
    </span>
  );
}
