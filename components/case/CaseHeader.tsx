import Link from "next/link";
import type { CaseStudy } from "@/content/site";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Placeholder";
import VisorBand from "@/components/ui/VisorBand";
import CaseCta from "./CaseCta";
import styles from "./CaseHeader.module.scss";

export default function CaseHeader({ study }: { study: CaseStudy }) {
  const role = study.meta.find((m) => m.label === "Role" || m.label === "Context")?.value ?? study.meta[0].value;
  const row = [
    { label: "Role", value: role },
    { label: "Timeline", value: study.page.timeline },
    { label: "Tools", value: study.page.tools },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/#work" className={styles.back}>
          <span aria-hidden="true">←</span> All work
        </Link>
        <div className={styles.top}>
          <span className={styles.index}>{study.index}/</span>
          <Pill {...study.pill} />
        </div>
        <h1 className={styles.title}>{study.title}</h1>
        <p className={styles.hook}>{study.hook}</p>
        <dl className={styles.meta}>
          {row.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                <Text>{m.value}</Text>
              </dd>
            </div>
          ))}
        </dl>
        {study.cta && (
          <div>
            <CaseCta cta={study.cta} />
          </div>
        )}
      </div>
      <VisorBand sweep />
    </header>
  );
}
