import { ui } from "@/content/site";
import styles from "./Footer.module.scss";

export default function Footer() {
  const [before, after] = ui.footerHint.split("/");
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>{ui.copyright}</span>
        <span>
          {before}
          <kbd>/</kbd>
          {after}
        </span>
      </div>
    </footer>
  );
}
