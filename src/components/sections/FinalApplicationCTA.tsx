import { ButtonLink } from "@/components/ui/ButtonLink";
import { home } from "@/content/site";
import { ApplicationStatusNote } from "./ApplicationStatus";
import styles from "./sections.module.css";

/** Closing invitation: as it scrolls in, the journey tree lets fall a new seed. */
export function FinalApplicationCTA() {
  const c = home.final;
  return (
    <section className={`section ${styles.final}`} id="begin" data-section="final-cta" aria-labelledby="final-title">
      <div className={`container ${styles.finalInner}`}>
        <h2 id="final-title">{c.title}</h2>
        <p className={`lede ${styles.centerLede}`}>{c.body}</p>
        <div className={`${styles.ctaRow} ${styles.center}`}>
          <ButtonLink href="/programme#apply" size="lg" track="apply_clicked">
            {c.primary}
          </ButtonLink>
          <ButtonLink href="/programme" variant="secondary" size="lg" track="programme_cta_clicked">
            {c.secondary}
          </ButtonLink>
        </div>
        <ApplicationStatusNote />
      </div>
    </section>
  );
}
