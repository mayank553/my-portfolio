import styles from "./Marquee.module.scss";

type Row = { area: string; promise: string; reality: string };

/** Slow horizontal loop of promise / reality pairs. Pauses on hover; static with reduced motion. */
export default function Marquee({ rows }: { rows: Row[] }) {
  const items = rows.map((r) => (
    <span key={r.area} className={styles.item}>
      <span className={styles.promise}>{r.promise}</span>
      <span className={styles.sep} aria-hidden="true">
        /
      </span>
      <span className={styles.reality}>{r.reality}</span>
    </span>
  ));

  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        <div className={styles.group}>{items}</div>
        <div className={styles.group}>{items}</div>
      </div>
    </div>
  );
}
