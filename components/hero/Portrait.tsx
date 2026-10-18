import Image from "next/image";
import { hero } from "@/content/site";
import HelmetSlot from "./HelmetSlot";
import MicroTag from "./MicroTag";
import styles from "./Portrait.module.scss";

export default function Portrait({ className }: { className?: string }) {
  return (
    <div className={[styles.visual, className].filter(Boolean).join(" ")}>
      <div className={styles.halo} aria-hidden="true" />
      {/* sits below the figure in stacking order, so it can never cover his face */}
      <HelmetSlot className={styles.helmet} />
      <div className={styles.figure}>
        <Image
          src="/portrait.webp"
          alt={hero.portraitAlt}
          width={760}
          height={1146}
          sizes="(min-width: 1024px) 440px, (min-width: 768px) 400px, 76vw"
          quality={90}
          preload
          className={styles.img}
        />
      </div>
      <MicroTag className={styles.tagUnit} lines={hero.tags.unit} barcode />
      <MicroTag className={styles.tagCerts} lines={hero.tags.certs} />
    </div>
  );
}
