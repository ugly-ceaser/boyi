import { ButtonLink } from "@/components/ui/ButtonLink";
import { home } from "@/content/site";
import { ApplicationStatusNote } from "./ApplicationStatus";
import styles from "./sections.module.css";

/** The hero: where the journey tree is still a seed. */
export function HeroSection() {
  return (
    <section className={styles.hero} id="top" data-section="hero" aria-labelledby="hero-title">
      <div className={`container ${styles.heroCopy}`}>
        <p className="label">Apprenticeship in modern soilless farming</p>
        <h1 id="hero-title" className={styles.heroTitle}>
          {home.hero.title}
        </h1>
        <p className={`lede ${styles.heroLede}`}>{home.hero.support}</p>
        <div className={`${styles.ctaRow} ${styles.heroCtas}`}>
          <ButtonLink href="/programme#apply" size="lg" track="apply_clicked">
            Apply Now
          </ButtonLink>
          <ButtonLink href="/programme" variant="secondary" size="lg" track="programme_cta_clicked">
            Explore the Programme
          </ButtonLink>
        </div>
        <ApplicationStatusNote />
      </div>
      {/* Scroll cue: a seed travelling down a fine line, like the tree's first root. */}
      <a href="#why" className={styles.scrollCue}>
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollTrack} aria-hidden="true">
          <span className={styles.scrollSeed} />
        </span>
        <span className="visually-hidden"> down to begin the journey</span>
      </a>
    </section>
  );
}
