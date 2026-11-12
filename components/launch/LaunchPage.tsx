import Image from "next/image";
import Link from "next/link";
import { cases, launch, person, thinking } from "@/content/site";
import HeroPortrait from "./HeroPortrait";
import styles from "./LaunchPage.module.scss";

function ProductObject({ state, label }: { state: "card" | "phone" | "back" | "rest"; label: string }) {
  return (
    <div className={`${styles.object} ${styles[state]}`} aria-label={label}>
      <div className={styles.objectTop}>
        <span>MB-07</span>
        <span>SPEC - BUILD</span>
      </div>
      <div className={styles.objectScreen}>
        <span className={styles.screenKicker}>Prototype OS</span>
        <strong>{label}</strong>
        <small>Requirement translated into something clickable.</small>
      </div>
      <div className={styles.objectBack}>
        <span>PRODUCT SPEC</span>
        <strong>Mayank</strong>
        <small>PRD / Prototype / UAT</small>
      </div>
    </div>
  );
}

export default function LaunchPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.hero} ${styles.band}`}>
        <div className={styles.heroBackdrop} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <p className={styles.identity}>
            <span>{launch.hero.identity.name}</span>
            <span className="visually-hidden">, </span>
            <span className={styles.role}>{launch.hero.identity.role}</span>
          </p>
          <h1>{launch.hero.headline}</h1>
          <p className={styles.lede}>{launch.hero.lede}</p>
          <div className={styles.actions}>
            <Link href={launch.hero.primary.href}>{launch.hero.primary.label}</Link>
            <Link href={launch.hero.secondary.href}>{launch.hero.secondary.label}</Link>
          </div>
        </div>
        <div className={styles.heroObject}>
          <HeroPortrait ring={launch.hero.ring} />
        </div>
      </section>

      <section className={styles.keyBenefit} id="benefit">
        <div className={styles.copyBlock}>
          <p className={styles.eyebrow}>{launch.keyBenefit.eyebrow}</p>
          <h2>{launch.keyBenefit.title}</h2>
          <p>{launch.keyBenefit.body}</p>
          <ul className={styles.proofList}>
            {launch.keyBenefit.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <figure className={styles.portrait}>
          <Image
            src="/portrait.webp"
            width={560}
            height={720}
            alt="Mayank Bhardwaj in a dark suit, arms crossed, smiling"
            priority
          />
        </figure>
      </section>

      <section className={styles.usage} id="work">
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{launch.usage.eyebrow}</p>
          <h2>{launch.usage.title}</h2>
          <p>{launch.usage.intro}</p>
        </div>
        <div className={styles.usageGrid}>
          <nav className={styles.caseIndex} aria-label="Usage case index">
            {cases.map((item, i) => (
              <a key={item.slug} href={`#usage-${item.slug}`}>
                {String(i + 1).padStart(2, "0")}
              </a>
            ))}
          </nav>
          <div className={styles.caseBeats}>
            {cases.map((item, i) => (
              <article className={styles.caseBeat} id={`usage-${item.slug}`} key={item.slug}>
                <div className={styles.caseMeta}>
                  <span>{String(i + 1).padStart(2, "0")}/05</span>
                  <span>{item.pill.label}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.hook}</p>
                <Link href={`/work/${item.slug}`}>Read case study</Link>
              </article>
            ))}
          </div>
          <div className={styles.phoneRail} aria-hidden="true">
            <ProductObject state="phone" label="Working prototype" />
          </div>
        </div>
      </section>

      <section className={`${styles.specs} ${styles.band}`} id="specs">
        <div>
          <p className={styles.eyebrow}>{launch.specs.eyebrow}</p>
          <h2>{launch.specs.title}</h2>
        </div>
        <div className={styles.specObject} aria-hidden="true">
          <ProductObject state="back" label="Back plate" />
        </div>
        <dl className={styles.specTable}>
          {launch.specs.rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.experience} id="experience">
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{launch.experience.eyebrow}</p>
          <h2>{launch.experience.title}</h2>
        </div>
        <ol className={styles.timeline}>
          {launch.experience.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <div className={styles.credentials}>
          <div>
            <h3>Education</h3>
            {launch.experience.education.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <div>
            <h3>Certifications</h3>
            {launch.experience.certifications.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.comparison}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{launch.comparison.eyebrow}</p>
          <h2>{launch.comparison.title}</h2>
        </div>
        <div className={styles.compareWrap}>
          <div className={styles.compareTable}>
            {launch.comparison.columns.map((column) => (
              <article key={column.label}>
                <h3>{column.label}</h3>
                <p>{column.value}</p>
              </article>
            ))}
          </div>
          <div aria-hidden="true">
            <ProductObject state="rest" label="Prototype resting" />
          </div>
        </div>
      </section>

      <section className={`${styles.voices} ${styles.band}`} id="thinking">
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{launch.voices.eyebrow}</p>
          <h2>{launch.voices.title}</h2>
          <p>{launch.voices.intro}</p>
        </div>
        <div className={styles.quotes}>
          {thinking.quotes.map((quote) => (
            <figure key={quote.context}>
              <blockquote>{quote.text}</blockquote>
              <figcaption>
                {quote.context}
                {quote.stat ? ` - ${quote.stat.value} ${quote.stat.label}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.hire} id="contact">
        <div className={styles.hireCopy}>
          <p className={styles.eyebrow}>{launch.hire.eyebrow}</p>
          <h2>{launch.hire.title}</h2>
          <p>{launch.hire.body}</p>
          <div className={styles.contactGrid}>
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href={person.linkedin.href} target="_blank" rel="noreferrer">
              {person.linkedin.label}
            </a>
            <a href={person.resume}>Download resume</a>
          </div>
        </div>
        <figure className={styles.hirePortrait}>
          <Image src="/portrait.webp" width={360} height={460} alt="" />
        </figure>
        <div aria-hidden="true">
          <ProductObject state="card" label="Ready to scope" />
        </div>
      </section>
    </div>
  );
}
