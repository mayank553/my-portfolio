import { contact, person } from "@/content/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import CopyEmail from "./CopyEmail";
import styles from "./Contact.module.scss";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <Reveal as="p" className={styles.label}>
          <span className={styles.index}>{contact.index}/</span> {contact.label}
        </Reveal>
        <Reveal as="h2" id="contact-title" className={styles.headline} i={1}>
          {contact.headline} <span className={styles.accent}>{contact.accent}</span>
        </Reveal>
        <Reveal as="p" className={styles.line} i={2}>
          {contact.line}
        </Reveal>

        <div className={styles.cells}>
          <Reveal className={styles.cell}>
            <span className={styles.cellLabel}>Email</span>
            <CopyEmail email={person.email} copiedLabel={contact.copied} />
          </Reveal>
          <Reveal className={styles.cell} i={1}>
            <span className={styles.cellLabel}>LinkedIn</span>
            <div className={styles.row}>
              <span className={styles.value}>{person.linkedin.label}</span>
              <Button href={person.linkedin.href} external variant="outline" className={styles.action}>
                Open ↗
              </Button>
            </div>
          </Reveal>
        </div>

        <div>
          <Button href={person.resume} variant="solid" target="_blank" rel="noopener">
            {contact.resumeLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
