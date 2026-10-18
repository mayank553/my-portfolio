import Link from "next/link";
import { work, type CaseStudy } from "@/content/site";
import Pill from "@/components/ui/Pill";
import ProductCall from "@/components/ui/ProductCall";
import MetricChips from "@/components/ui/MetricChips";
import CaseCta from "@/components/case/CaseCta";
import CaseMock from "@/components/mocks/CaseMock";
import Reveal from "@/components/ui/Reveal";
import styles from "./CaseRow.module.scss";

export default function CaseRow({ study }: { study: CaseStudy }) {
  const href = `/work/${study.slug}`;
  return (
    <article className={styles.row} aria-labelledby={`case-${study.slug}`}>
      <Reveal className={styles.meta}>
        <span className={styles.index}>{study.index}</span>
        <Pill {...study.pill} />
        <dl className={styles.dl}>
          {study.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className={styles.body} i={1}>
        <h3 id={`case-${study.slug}`} className={styles.title}>
          <Link href={href}>{study.title}</Link>
        </h3>
        <p className={styles.hook}>{study.hook}</p>
        <p className={styles.problem}>{study.problem}</p>
        <div>
          <p className={styles.pointsLabel}>{study.pointsLabel}</p>
          <ul className={styles.points}>
            {study.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        {study.productCall && <ProductCall>{study.productCall}</ProductCall>}
        {study.northStar && <ProductCall label="North star">{study.northStar}</ProductCall>}
        {study.metrics && <MetricChips items={study.metrics} />}
        <div className={styles.links}>
          <Link href={href} className={styles.more}>
            {work.readMore} <span aria-hidden="true">→</span>
          </Link>
          {study.cta && <CaseCta cta={study.cta} />}
        </div>
      </Reveal>

      <Reveal className={styles.mock} i={2}>
        <CaseMock kind={study.mock} label={study.mockLabel} />
      </Reveal>
    </article>
  );
}
