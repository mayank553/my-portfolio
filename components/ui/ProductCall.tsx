import { work } from "@/content/site";
import styles from "./ProductCall.module.scss";

export default function ProductCall({ children, label = work.productCallLabel }: { children: string; label?: string }) {
  return (
    <aside className={styles.box}>
      <p className={styles.label}>{label}</p>
      <p className={styles.text}>{children}</p>
    </aside>
  );
}
