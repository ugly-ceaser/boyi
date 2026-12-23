import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home, partners } from "@/content/site";
import styles from "./sections.module.css";

export function SponsorsSection() {
  const c = home.partners;
  return (
    <section className="section" id="partners" data-section="partners" aria-labelledby="partners-title">
      <div className="container">
        <div className={styles.visionGrid}>
          <div>
            <SectionLabel>{c.label}</SectionLabel>
            <h2 id="partners-title">{c.title}</h2>
            <p className={`lede ${styles.gapTop}`}>{c.body}</p>
            <p className={styles.gapTop}>We would like to work with organisations and individuals who support:</p>
            <ul className={styles.chipsLight}>
              {c.supports.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className={styles.visionIllus}>
            <Image src="/illustrations/partnership.svg" alt="Two people fitting together the pieces of a large light bulb." width={500} height={500} unoptimized />
          </div>
        </div>

        <ul className={styles.partnerTypes}>
          {c.categories.map((cat) => (
            <li key={cat.title}>
              <h3>{cat.title}</h3>
              <p className="muted">{cat.body}</p>
            </li>
          ))}
        </ul>

        {partners.length > 0 && (
          <ul className={styles.logos} aria-label="Our partners">
            {partners.map((p) => (
              <li key={p.name}>
                <Image src={p.logo} alt={p.name} width={160} height={64} />
              </li>
            ))}
          </ul>
        )}

        <div className={styles.closingRow}>
          <p className="muted">Partnerships shown here are only those formally confirmed by BOYI.</p>
          <ButtonLink href="/partners#enquiry" track="partnership_cta_clicked">
            {c.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
