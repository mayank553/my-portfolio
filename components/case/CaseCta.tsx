import { isPlaceholder, type Link } from "@/content/site";
import Button, { buttonStyles } from "@/components/ui/Button";
import styles from "./CaseCta.module.scss";

/** External CTA. While the URL is still a {{placeholder}}, renders a disabled button that says so. */
export default function CaseCta({ cta }: { cta: Link }) {
  if (isPlaceholder(cta.href)) {
    return (
      <span
        className={`${buttonStyles.btn} ${buttonStyles.signal} ${styles.pending}`}
        aria-disabled="true"
        title={`Link pending: ${cta.href}`}
      >
        {cta.label}
      </span>
    );
  }
  return (
    <Button href={cta.href} variant="signal" external={cta.external}>
      {cta.label}
    </Button>
  );
}
