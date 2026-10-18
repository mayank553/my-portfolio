import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cases, getCase, type CaseStudy } from "@/content/site";
import CaseHeader from "@/components/case/CaseHeader";
import CaseBlock, { caseBlockStyles as s } from "@/components/case/CaseBlock";
import DataTable from "@/components/case/DataTable";
import ImageSlot from "@/components/case/ImageSlot";
import NextCase from "@/components/case/NextCase";
import ProductCall from "@/components/ui/ProductCall";
import MetricChips from "@/components/ui/MetricChips";
import Text from "@/components/ui/Placeholder";
import styles from "./page.module.scss";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = getCase((await params).slug);
  if (!study) return {};
  return { title: `${study.title} · Mayank Bhardwaj`, description: study.hook };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const study = getCase((await params).slug);
  if (!study) notFound();

  const i = cases.indexOf(study);
  const next = cases[(i + 1) % cases.length];
  const brand = study.slug === "adalattrack" ? ("adalattrack" as const) : undefined;

  const blocks = buildBlocks(study, brand);

  return (
    <article>
      <CaseHeader study={study} />
      <div className={styles.body}>
        {blocks.map((b, n) => (
          <CaseBlock key={b.title} index={String(n + 1).padStart(2, "0")} title={b.title}>
            {b.content}
          </CaseBlock>
        ))}
        <NextCase study={next} />
      </div>
    </article>
  );
}

function buildBlocks(study: CaseStudy, brand?: "adalattrack") {
  const { page } = study;
  const blocks: { title: string; content: React.ReactNode }[] = [];

  blocks.push({
    title: "The problem",
    content: (
      <>
        <p className={styles.lead}>{study.problem}</p>
        {page.evidence.text.map((t) => (
          <p key={t}>{t}</p>
        ))}
        {page.brandNote && <p className={s.note}>{page.brandNote}</p>}
        <div className={page.evidence.images.length > 1 ? s.pair : undefined}>
          {page.evidence.images.map((img) => (
            <ImageSlot key={img} label={img} tag="Evidence" brand={brand} />
          ))}
        </div>
        {page.evidence.note && <p className={s.note}>{page.evidence.note}</p>}
      </>
    ),
  });

  blocks.push({
    title: "Who it's for",
    content: (
      <>
        <div className={s.persona}>
          {page.persona.label && <span className={s.personaTag}>{page.persona.label}</span>}
          <h3>
            <Text>{page.persona.name}</Text>
          </h3>
          <p>
            <Text>{page.persona.summary}</Text>
          </p>
          <p>
            <strong>Why this one: </strong>
            <Text>{page.persona.why}</Text>
          </p>
        </div>
      </>
    ),
  });

  blocks.push({
    title: "Prioritisation",
    content: (
      <>
        <p className={s.note}>Method: {page.prioritisation.method}</p>
        <DataTable
          caption={`${study.title} prioritisation, ${page.prioritisation.method}`}
          columns={page.prioritisation.columns}
          rows={page.prioritisation.rows}
        />
      </>
    ),
  });

  blocks.push({
    title: "The solution",
    content: (
      <>
        {page.solution.map((step) => (
          <div key={step.title} className={s.step}>
            <h3>{step.title}</h3>
            <p>{step.caption}</p>
            <div className={step.images.length > 1 ? s.pair : undefined}>
              {step.images.map((img, k) => (
                <ImageSlot
                  key={img}
                  label={img}
                  brand={brand}
                  tag={step.images.length > 1 ? (k === 0 ? "Before" : "After") : undefined}
                />
              ))}
            </div>
          </div>
        ))}
      </>
    ),
  });

  if (study.productCall) {
    blocks.push({ title: "The product call", content: <ProductCall>{study.productCall}</ProductCall> });
  }
  if (study.northStar) {
    blocks.push({ title: "North star", content: <ProductCall label="North star">{study.northStar}</ProductCall> });
  }

  blocks.push({
    title: "Metrics",
    content: study.metrics ? (
      <MetricChips items={study.metrics} />
    ) : (
      <p>
        <Text>{study.pill.kind === "shipped" ? "{{REAL USAGE NUMBERS, IF YOU WANT TO SHARE THEM}}" : "{{TARGET METRICS}}"}</Text>
      </p>
    ),
  });

  blocks.push({
    title: "What I'd do next",
    content: (
      <ul className={s.list}>
        {page.next.map((n) => (
          <li key={n}>
            <Text>{n}</Text>
          </li>
        ))}
      </ul>
    ),
  });

  return blocks;
}
