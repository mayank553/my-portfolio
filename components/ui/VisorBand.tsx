import styles from "./VisorBand.module.scss";

type Props = {
  /** run the one-off highlight sweep on load */
  sweep?: boolean;
  className?: string;
};

export default function VisorBand({ sweep = false, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={[styles.band, sweep && styles.sweep, className].filter(Boolean).join(" ")}
    />
  );
}
