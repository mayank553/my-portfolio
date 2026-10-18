import { pattern } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import VisorBand from "@/components/ui/VisorBand";
import Marquee from "./Marquee";
import styles from "./Pattern.module.scss";

export default function Pattern() {
  return (
    <section id="pattern" className={styles.pattern} aria-labelledby="pattern-title">
      <VisorBand />
      <div className={styles.inner}>
        <Reveal as="p" className={styles.label}>
          <span className={styles.index}>{pattern.index}/</span> {pattern.label}
        </Reveal>
        <Reveal as="h2" id="pattern-title" className={styles.statement} i={1}>
          {pattern.lead} <span className={styles.accent}>{pattern.accent}</span> {pattern.tail}
        </Reveal>

        <ul role="list" className={styles.grid}>
          {pattern.rows.map((r, i) => (
            <Reveal as="li" key={r.area} className={styles.cell} i={i}>
              <span className={styles.area}>{r.area}</span>
              <span className={styles.promise}>{r.promise}</span>
              <span className={styles.reality}>{r.reality}</span>
            </Reveal>
          ))}
        </ul>
      </div>
      <Marquee rows={pattern.rows} />
    </section>
  );
}
