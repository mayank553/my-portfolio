import { work } from "@/content/site";
import styles from "./MetricChips.module.scss";

export default function MetricChips({ items }: { items: string[] }) {
  return (
    <div className={styles.wrap}>
      <p className={styles.label}>{work.metricsLabel}</p>
      <ul role="list" className={styles.list}>
        {items.map((m) => (
          <li key={m} className={styles.chip}>
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}
