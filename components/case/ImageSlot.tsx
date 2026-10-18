import styles from "./ImageSlot.module.scss";

type Props = {
  /** a {{IMAGE: …}} placeholder, shown until a real screenshot replaces it */
  label: string;
  tag?: string;
  brand?: "adalattrack";
};

export default function ImageSlot({ label, tag, brand }: Props) {
  return (
    <figure className={[styles.slot, brand && styles[brand]].filter(Boolean).join(" ")}>
      {tag && <span className={styles.tag}>{tag}</span>}
      <figcaption className={styles.label}>{label}</figcaption>
    </figure>
  );
}
