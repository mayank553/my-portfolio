import Image from "next/image";
import Link from "next/link";
import { cases, contact, experience, glance, hero, person, theme, thinking, ui, work } from "@/content/site";
import CopyEmailButton from "./CopyEmailButton";
import HeroPortrait from "./HeroPortrait";
import styles from "./LaunchPage.module.scss";

export default function LaunchPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBackdrop} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <p className={styles.identity}>
            <span>{person.name}</span>
            <span className="visually-hidden">, </span>
            <span className={styles.role}>{person.role}</span>
          </p>
          <h1>{hero.headline}</h1>
          <p className={styles.lede}>{hero.supportingLine}</p>
          <div className={styles.actions}>
            <Link href={hero.primary.href}>{hero.primary.label}</Link>
            <Link href={hero.secondary.href}>{hero.secondary.label}</Link>
          </div>
        </div>
        <div className={styles.heroObject}>
          <HeroPortrait alt={ui.portraitAlt} />
        </div>
      </section>

      <section className={styles.glance} id="glance">
        <h2 className={styles.sectionLabel}>{glance.title}</h2>
        <ul className={styles.glanceList} role="list">
          {glance.items.map((item) => {
            // "Up to 98%": the qualifier is set small so the number stays one display line
            const [, qualifier, figure] = item.value.match(/^(.*?)(\d\S*)$/) ?? ["", "", item.value];
            return (
              <li key={item.label}>
                <p className={styles.glanceValue}>
                  {qualifier && <span className={styles.glanceQualifier}>{qualifier}</span>}
                  {figure}
                </p>
                <p className={styles.glanceLabel}>{item.label}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.work} id="work">
        <div className={styles.workBars} aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <h2 className={styles.sectionLabel}>{work.title}</h2>
        <div className={styles.workGrid}>
          <nav className={styles.caseIndex} aria-label={ui.caseIndex}>
            {cases.map((item) => (
              <a key={item.slug} href={`#case-${item.slug}`}>
                {item.index}
              </a>
            ))}
          </nav>
          <div className={styles.caseList}>
            {cases.map((item) => (
              <article className={styles.caseCard} id={`case-${item.slug}`} key={item.slug}>
                <p className={styles.caseMeta}>
                  <span>
                    {item.index}/{String(cases.length).padStart(2, "0")}
                  </span>
                  <span className={styles.casePill} data-kind={item.pill.kind}>
                    {item.pill.label}
                  </span>
                </p>
                <h3>{item.title}</h3>
                <p className={styles.caseHook}>{item.hook}</p>
                <Link href={`/work/${item.slug}`} className={styles.caseLink}>
                  {ui.readCase}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.theme} id="theme">
        <div className={styles.themeHead}>
          <h2 className={styles.sectionLabel}>{theme.title}</h2>
          <p className={styles.themeStatement}>{theme.statement}</p>
        </div>
        <dl className={styles.themeRows}>
          {theme.rows.map((row) => (
            <div key={row.area}>
              <dt>{row.area}</dt>
              <dd>
                <span className={styles.themePromise}>{row.promise}</span>
                <span className={styles.themeArrow}> → </span>
                <span className={styles.themeReality}>{row.reality}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.experience} id="experience">
        <h2 className={styles.sectionLabel}>{experience.title}</h2>
        <ol className={styles.roles}>
          {experience.jobs.map((job) => (
            <li key={`${job.company}-${job.dates}`}>
              <p className={styles.roleWhen}>
                <span>{job.dates}</span>
                <span className="visually-hidden">, </span>
                <span>{job.city}</span>
              </p>
              <div>
                <h3 className={styles.roleTitle}>
                  {job.title}
                  <span className="visually-hidden">, </span>
                  <span className={styles.roleCompany}>{job.company}</span>
                </h3>
                <ul className={styles.rolePoints}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.creds}>
          {experience.columns.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.voices} id="thinking">
        <h2 className={styles.sectionLabel}>{thinking.title}</h2>
        <div className={styles.quoteGrid}>
          {thinking.quotes.map((quote) => (
            <figure key={quote.context} className={styles.quote}>
              <blockquote>{quote.text}</blockquote>
              <figcaption>
                {quote.context}
                {quote.stat && (
                  <span className={styles.quoteStat}>
                    <span className="visually-hidden"> (</span>
                    {quote.stat}
                    <span className="visually-hidden">)</span>
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div className={styles.contactCopy}>
          <h2 className={styles.contactTitle}>{contact.headline}</h2>
          <p className={styles.contactLine}>{contact.line}</p>
          <div className={styles.contactActions}>
            <a href={`mailto:${person.email}`} className={styles.contactPrimary} data-email="">
              {person.email}
            </a>
            <CopyEmailButton className={styles.contactSecondary} />
            <a href={person.linkedin.href} target="_blank" rel="noreferrer" className={styles.contactSecondary}>
              {person.linkedin.label}
            </a>
            <a href={person.resume} className={styles.contactSecondary}>
              {ui.downloadResume}
            </a>
          </div>
          <p className={styles.contactWhere}>{person.location}</p>
        </div>
        <figure className={styles.contactPortrait} aria-hidden="true">
          <div className={styles.contactGlow} />
          <span className={styles.contactCut}>
            <Image src="/portrait.webp" width={360} height={543} alt="" sizes="(min-width: 1024px) 22rem, 70vw" />
          </span>
        </figure>
      </section>
    </div>
  );
}
