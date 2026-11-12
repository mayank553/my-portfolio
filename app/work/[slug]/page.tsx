import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cases, getCase, ui, type CaseBlock as Block } from "@/content/site";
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

  return (
    <article className={styles.article}>
      <CaseHeader study={study} />
      <div className={styles.body}>
        {study.blocks.map((block, n) => (
          <CaseBlock key={block.title} index={String(n + 1).padStart(2, "0")} title={block.title}>
            {renderBlock(block, `${study.title} ${block.title}`, brand)}
          </CaseBlock>
        ))}
        <NextCase study={next} />
      </div>
    </article>
  );
}

function Images({ images, brand }: { images: string[]; brand?: "adalattrack" }) {
  const pair = images.length > 1;
  return (
    <div className={pair ? s.pair : undefined}>
      {images.map((img, k) => (
        <ImageSlot
          key={img}
          label={img}
          brand={brand}
          tag={pair ? (k === 0 ? ui.imageTags.before : ui.imageTags.after) : undefined}
        />
      ))}
    </div>
  );
}

function renderBlock(block: Block, caption: string, brand?: "adalattrack") {
  switch (block.type) {
    case "text":
      return (
        <>
          {block.paragraphs.map((p, k) => (
            <p key={p} className={k === 0 ? styles.lead : undefined}>
              {p}
            </p>
          ))}
          {block.images && <Images images={block.images} brand={brand} />}
        </>
      );
    case "list":
      return (
        <ul className={s.list}>
          {block.items.map((item) => (
            <li key={item}>
              <Text>{item}</Text>
            </li>
          ))}
        </ul>
      );
    case "table":
      return <DataTable caption={caption} columns={block.columns} rows={block.rows} />;
    case "steps":
      return block.steps.map((step) => (
        <div key={step.title} className={s.step}>
          <h3>{step.title}</h3>
          <p>{step.caption}</p>
          <Images images={step.images} brand={brand} />
        </div>
      ));
    case "callout":
      return <ProductCall label={block.title}>{block.text}</ProductCall>;
    case "metrics":
      return <MetricChips label={block.label} items={block.items} />;
  }
}
