import Link from "next/link";
import { ui, type CaseStudy } from "@/content/site";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Placeholder";
import VisorBand from "@/components/ui/VisorBand";
import CaseCta from "./CaseCta";
import styles from "./CaseHeader.module.scss";

export default function CaseHeader({ study }: { study: CaseStudy }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/#work" className={styles.back}>
          <span aria-hidden="true">←</span> {ui.allWork}
        </Link>
        <div className={styles.top}>
          <span className={styles.index}>{study.index}/</span>
          <Pill {...study.pill} />
        </div>
        <h1 className={styles.title}>{study.title}</h1>
        <p className={styles.hook}>{study.hook}</p>
        {study.meta.length > 0 && (
        <dl className={styles.meta}>
          {study.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                <Text>{m.value}</Text>
              </dd>
            </div>
          ))}
        </dl>
        )}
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
