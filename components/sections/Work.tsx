import { cases, work } from "@/content/site";
import SectionHeader from "@/components/ui/SectionHeader";
import CaseRow from "./CaseRow";
import styles from "./Work.module.scss";

export default function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <SectionHeader id="work-title" index={work.index} label={work.label} title={work.title} intro={work.intro} />
      <ol role="list" className={styles.list}>
        {cases.map((c) => (
          <li key={c.slug}>
            <CaseRow study={c} />
          </li>
        ))}
      </ol>
    </section>
  );
}
