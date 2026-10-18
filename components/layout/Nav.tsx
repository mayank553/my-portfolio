import Link from "next/link";
import { nav } from "@/content/site";
import CommandButton from "./CommandButton";
import styles from "./Nav.module.scss";

export default function Nav() {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.mark}>
          M<span className={styles.slash}>/</span>B<span className="visually-hidden">, Mayank Bhardwaj, home</span>
        </Link>
        <nav aria-label="Primary" className={styles.links}>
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
