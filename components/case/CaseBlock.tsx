import Reveal from "@/components/ui/Reveal";
import styles from "./CaseBlock.module.scss";

type Props = { index: string; title: string; children: React.ReactNode };

/** One numbered section on a case page: mono index + heading in the left rail, content right. */
export default function CaseBlock({ index, title, children }: Props) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <Reveal as="section" className={styles.block} aria-labelledby={id}>
      <div className={styles.rail}>
        <span className={styles.index}>{index}/</span>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      </div>
      <div className={styles.content}>{children}</div>
    </Reveal>
  );
}

export { styles as caseBlockStyles };
