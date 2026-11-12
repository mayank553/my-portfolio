import Link from "next/link";
import { ui, type CaseStudy } from "@/content/site";
import styles from "./NextCase.module.scss";

export default function NextCase({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/work/${study.slug}`} className={styles.next}>
      <span className={styles.label}>{ui.nextCase} →</span>
      <span className={styles.title}>{study.title}</span>
      <span className={styles.hook}>{study.hook}</span>
    </Link>
  );
}
