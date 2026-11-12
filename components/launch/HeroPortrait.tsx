import Image from "next/image";
import styles from "./HeroPortrait.module.scss";

// Geometry is in image-width units: the portrait is 100 wide and ~151 tall,
// with 19 units of headroom above it for the halo ring (viewBox y starts at -19).
// The ring is drawn BEHIND the cut-out, so wherever it crosses the head the
// portrait hides it; it can never sit over the eyes or face.
const CX = 44;
const CY = 1;
const RX = 47;
const RY = 10;
const TILT = -6;

const upperArc = `M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY}`;
const lowerArc = `M ${CX + RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX - RX} ${CY}`;

const BARS = 7;

export default function HeroPortrait({ ring }: { ring: string }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.stage}>
        <div className={styles.halo} aria-hidden="true" />

        <div className={styles.bars} aria-hidden="true">
          {Array.from({ length: BARS }, (_, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>

        <svg className={styles.ring} viewBox="0 -19 100 170" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="hero-ring-grad" gradientUnits="userSpaceOnUse" x1={CX - RX} y1="0" x2={CX + RX} y2="0">
              {/* colours come from --cyan / --violet via CSS (see .stopCyan etc.) */}
              <stop className={styles.stopCyan} offset="0" />
              <stop className={styles.stopMid} offset="0.55" />
              <stop className={styles.stopViolet} offset="1" />
            </linearGradient>
            <filter id="hero-ring-bloom" x="-20%" y="-60%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
            <path id="hero-ring-upper" d={upperArc} />
          </defs>
          <g transform={`rotate(${TILT} ${CX} ${CY})`}>
            <g className={styles.bloom} filter="url(#hero-ring-bloom)">
              <path d={upperArc} />
              <path d={lowerArc} />
            </g>
            <g className={styles.ribbon}>
              <path d={upperArc} />
              <path d={lowerArc} />
            </g>
            <path className={styles.edge} d={upperArc} />
            <text className={styles.ringText} dominantBaseline="central">
              <textPath href="#hero-ring-upper" startOffset="50%" textAnchor="middle">
                {ring.toUpperCase()}
              </textPath>
            </text>
          </g>
        </svg>

        <Image
          className={styles.portrait}
          src="/portrait.webp"
          width={760}
          height={1146}
          sizes="(min-width: 1024px) 32rem, 86vw"
          alt="Mayank Bhardwaj in a dark suit, arms crossed, smiling"
          priority
        />
      </div>
      <figcaption className={styles.caption}>{ring}</figcaption>
    </figure>
  );
}
