import styles from "./MetricChips.module.scss";

export default function MetricChips({ label, items }: { label: string; items: string[] }) {
  return (
    <div className={styles.wrap}>
      <p className={styles.label}>{label}</p>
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
