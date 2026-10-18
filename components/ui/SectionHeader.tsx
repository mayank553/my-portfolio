import Reveal from "./Reveal";
import styles from "./SectionHeader.module.scss";

type Props = {
  index: string;
  label: string;
  title: string;
  intro?: string;
  id?: string;
};

export default function SectionHeader({ index, label, title, intro, id }: Props) {
  return (
    <Reveal as="header" className={styles.header}>
      <p className={styles.label}>
        <span className={styles.index}>{index}/</span> {label}
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </Reveal>
  );
}
