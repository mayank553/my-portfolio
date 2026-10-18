import { hero } from "@/content/site";
import Button from "@/components/ui/Button";
import VisorBand from "@/components/ui/VisorBand";
import Portrait from "./Portrait";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            <span>{hero.eyebrow[0]}</span>
            <span className={styles.sep} aria-hidden="true">
              ·
            </span>
            <span className={styles.eyebrowMuted}>{hero.eyebrow[1]}</span>
          </p>

          <h1 id="hero-title" className={styles.headline}>
            {hero.headline.map((line) => (
              <span key={line.text} className={line.accent ? styles.accent : styles.line}>
                {line.text}
              </span>
            ))}
          </h1>

          <p className={styles.lede}>
            {hero.lede} <span className={styles.ledeMore}>{hero.ledeMore}</span>
          </p>

          <div className={styles.actions}>
            {hero.actions.map((a) => (
              <Button key={a.href} href={a.href} variant={a.variant}>
                {a.label}
              </Button>
            ))}
          </div>
        </div>

        <Portrait className={styles.visual} />
      </div>

      <VisorBand sweep className={styles.band} />
    </section>
  );
}
