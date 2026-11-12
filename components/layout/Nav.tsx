import Link from "next/link";
import { nav, ui } from "@/content/site";
import CommandButton from "./CommandButton";
import styles from "./Nav.module.scss";

export default function Nav() {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.mark}>
          M<span className={styles.slash}>/</span>B<span className="visually-hidden">, {ui.homeLabel}</span>
        </Link>
        <nav aria-label={ui.primaryNav} className={styles.links}>
          <ul role="list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <CommandButton className={styles.command} />
      </div>
    </header>
  );
}
