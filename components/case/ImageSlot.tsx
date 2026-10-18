import Image from "next/image";
import { isPlaceholder } from "@/content/site";
import styles from "./ImageSlot.module.scss";

type Props = {
  /**
   * Either a `{{IMAGE: …}}` placeholder (shown as a dashed slot), or a real screenshot
   * written as "/cases/file.webp | alt text" (file in /public, 16:10 works best).
   */
  label: string;
  tag?: string;
  brand?: "adalattrack";
};

export default function ImageSlot({ label, tag, brand }: Props) {
  const cls = [styles.slot, brand && styles[brand]].filter(Boolean).join(" ");

  if (!isPlaceholder(label) && label.startsWith("/")) {
    const [src, alt = ""] = label.split("|").map((s) => s.trim());
    return (
      <figure className={`${cls} ${styles.filled}`}>
        {tag && <span className={styles.tag}>{tag}</span>}
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 48rem, 100vw" className={styles.img} />
      </figure>
    );
  }

  return (
    <figure className={cls}>
      {tag && <span className={styles.tag}>{tag}</span>}
      <figcaption className={styles.label}>{label}</figcaption>
    </figure>
  );
}
