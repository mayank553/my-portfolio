import { experience } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./Experience.module.scss";

export default function Experience() {
  return (
    <section id="experience" className={styles.experience} aria-labelledby="experience-title">
      <SectionHeader id="experience-title" index={experience.index} label={experience.label} title={experience.title} />

      <ol role="list" className={styles.timeline}>
        {experience.jobs.map((job) => (
          <Reveal as="li" key={job.dates} className={styles.job}>
            <time className={styles.dates}>{job.dates}</time>
            <div className={styles.main}>
              <h3 className={styles.role}>
                {job.title} <span className={styles.company}>· {job.company}</span>
              </h3>
              <ul className={styles.points}>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <span className={styles.city}>{job.city}</span>
          </Reveal>
        ))}
      </ol>

      <div className={styles.columns}>
        {experience.columns.map((col, i) => (
          <Reveal key={col.title} className={styles.column} i={i}>
            <h3 className={styles.colTitle}>{col.title}</h3>
            <ul role="list">
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
