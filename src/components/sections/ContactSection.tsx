import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { home } from "@/content/site";
import styles from "./sections.module.css";

export function ContactSection() {
  const c = home.contact;
  return (
    <section className="section" id="contact" data-section="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.visionGrid}>
          <div>
            <h2 id="contact-title">{c.title}</h2>
            <p className={`lede ${styles.gapTop}`}>{c.body}</p>
          </div>
          <div className={styles.contactIllus}>
            <Image src="/illustrations/contact.svg" alt="Two people at their desks, ready to answer messages." width={500} height={500} unoptimized />
          </div>
        </div>
        <ul className={styles.contactCards}>
          {c.categories.map((cat) => (
            <li key={cat.title}>
              <h3>{cat.title}</h3>
              <p className="muted">{cat.body}</p>
              <ButtonLink href={cat.href} variant="text" track={cat.href.startsWith("/partners") ? "partnership_cta_clicked" : "contact_cta_clicked"}>
                {cat.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
