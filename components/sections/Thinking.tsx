import { thinking } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./Thinking.module.scss";

export default function Thinking() {
  return (
    <section id="thinking" className={styles.thinking} aria-labelledby="thinking-title">
      <SectionHeader
        id="thinking-title"
        index={thinking.index}
        label={thinking.label}
        title={thinking.title}
        intro={thinking.intro}
      />
      <ul role="list" className={styles.grid}>
        {thinking.quotes.map((q, i) => (
          <Reveal as="li" key={q.context} className={styles.card} i={i}>
            <figure>
              <figcaption className={styles.context}>{q.context}</figcaption>
              <blockquote className={styles.quote}>
                <p>{q.text}</p>
              </blockquote>
            </figure>
            {q.stat && (
              <p className={styles.stat}>
                <strong data-num>{q.stat.value}</strong> {q.stat.label}
              </p>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
