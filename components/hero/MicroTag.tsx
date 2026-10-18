import styles from "./MicroTag.module.scss";

type Props = {
  lines: string[];
  barcode?: boolean;
  align?: "start" | "end";
  className?: string;
};

export default function MicroTag({ lines, barcode, align = "start", className }: Props) {
  return (
    <div
      className={[styles.tag, align === "end" && styles.end, className].filter(Boolean).join(" ")}
      aria-hidden="true"
    >
      {lines.map((l, i) => (
        <span key={l} className={i === 0 ? styles.primary : undefined}>
          {l}
        </span>
      ))}
      {barcode && <span className={styles.barcode} />}
    </div>
  );
}
