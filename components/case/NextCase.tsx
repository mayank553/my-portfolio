import Link from "next/link";
import type { CaseStudy } from "@/content/site";
import styles from "./NextCase.module.scss";

export default function NextCase({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/work/${study.slug}`} className={styles.next}>
      <span className={styles.label}>Next case →</span>
      <span className={styles.title}>{study.title}</span>
      <span className={styles.hook}>{study.hook}</span>
    </Link>
  );
}
