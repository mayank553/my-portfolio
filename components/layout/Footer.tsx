import { footer } from "@/content/site";
import styles from "./Footer.module.scss";

export default function Footer() {
  const [before, after] = footer.hint.split("/");
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>{footer.copyright}</span>
        <span>
          {before}
          <kbd>/</kbd>
          {after}
        </span>
      </div>
    </footer>
  );
}
