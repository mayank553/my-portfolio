import { facts } from "@/content/site";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import styles from "./Facts.module.scss";

export default function Facts() {
  return (
    <section className={styles.facts} aria-label="Key numbers">
      <ul role="list" className={styles.grid}>
        {facts.map((f, i) => (
          <Reveal as="li" key={f.label} className={styles.cell} i={i}>
            <span className={styles.value}>
              <CountUp value={f.value} prefix={f.prefix} suffix={f.suffix} />
            </span>
            <span className={styles.label}>{f.label}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
