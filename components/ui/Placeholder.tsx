import { isPlaceholder } from "@/content/site";
import styles from "./Placeholder.module.scss";

/** Renders text as-is, or as a visible dashed slot when it is a {{placeholder}}. */
export default function Text({ children }: { children: string }) {
  if (!isPlaceholder(children)) return <>{children}</>;
  return <span className={styles.slot}>{children}</span>;
}
