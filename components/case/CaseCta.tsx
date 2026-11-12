import { isPlaceholder, type Link } from "@/content/site";
import Button, { buttonStyles } from "@/components/ui/Button";
import Text from "@/components/ui/Placeholder";
import styles from "./CaseCta.module.scss";

/** External CTA. While the URL is still a {{placeholder}}, renders a disabled button plus the visible TODO. */
export default function CaseCta({ cta }: { cta: Link }) {
  if (isPlaceholder(cta.href)) {
    return (
      <>
        <span className={`${buttonStyles.btn} ${buttonStyles.signal} ${styles.pending}`} aria-disabled="true">
          {cta.label}
        </span>{" "}
        <Text>{cta.href}</Text>
      </>
    );
  }
  return (
    <Button href={cta.href} variant="signal" external={cta.external}>
      {cta.label}
    </Button>
  );
}
