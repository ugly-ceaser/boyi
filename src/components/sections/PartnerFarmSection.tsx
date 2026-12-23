import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pending, PhotoSlot } from "@/components/ui/Pending";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home } from "@/content/site";
import styles from "./sections.module.css";

/**
 * The move from story to reality. Photography only: this section must show
 * genuine Dane Soilless Farms imagery, so it renders honest photo slots
 * until BOYI supplies it (PRD 8.5).
 */
export function PartnerFarmSection() {
  const c = home.farm;
  return (
    <section className="section" id="farm" data-section="farm" aria-labelledby="farm-title">
      <div className="container">
        <div className={styles.sectionHead}>
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="farm-title">{c.title}</h2>
          <p className={`lede ${styles.gapTop}`}>{c.body}</p>
        </div>

        <div className={styles.farmGrid}>
          {c.areas.map((a, i) => (
            <article key={a.title} className={`reveal ${styles.farmCard}`} data-wide={i === 0}>
              <PhotoSlot label={a.photo} ratio={i === 0 ? "16 / 10" : "4 / 3"} />
              <h3>{a.title}</h3>
              <p className="muted">{a.body}</p>
            </article>
          ))}
        </div>

        <Pending block>
          Verified facts about Dane Soilless Farms (location, what apprentices will work on) and real photographs or footage.
          No figures or claims are shown until BOYI confirms them.
        </Pending>

        <div className={styles.closingRow}>
          <p className="closing-line">{c.closing}</p>
          <ButtonLink href="/programme" variant="text" track="programme_cta_clicked">
            {c.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
