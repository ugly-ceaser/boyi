import { GrowthGlyph } from "@/components/illustrations/GrowthGlyph";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home } from "@/content/site";
import styles from "./sections.module.css";

/** `glyphs`: the small growth icons; off on the homepage, where the journey tree carries that story. */
export function ApprenticeJourneyTimeline({ glyphs = true }: { glyphs?: boolean }) {
  const c = home.journey;
  return (
    <section className={`section ${styles.journeyBand}`} id="journey" data-section="journey" aria-labelledby="journey-title">
      <div className="container">
        <div className={styles.sectionHead}>
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="journey-title">{c.title}</h2>
        </div>

        <ol className={styles.timeline}>
          {c.stages.map((s, i) => (
            <li key={s.title} className={styles.stageItem}>
              {glyphs && <GrowthGlyph stage={i as 0 | 1 | 2 | 3 | 4 | 5} className={styles.glyph} />}
              <p className={styles.stageNum}>Stage {i + 1}</p>
              <h3>{s.title}</h3>
              <p className="muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className={styles.closingRow}>
          <p className={styles.note}>
            <strong>Please note:</strong> {c.note}
          </p>
          <ButtonLink href="/programme#apply" track="apply_clicked">
            {c.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
