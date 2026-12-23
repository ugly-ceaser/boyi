import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home } from "@/content/site";
import styles from "./sections.module.css";

/** Graduate support is a future ambition, never presented as a service (PRD Decision 10). */
export function IndependenceSection() {
  const c = home.beyond;
  return (
    <section className="section" id="beyond" data-section="beyond" aria-labelledby="beyond-title">
      <div className={`container ${styles.visionGrid}`}>
        <div>
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="beyond-title">{c.title}</h2>
          <p className={`lede ${styles.gapTop}`}>{c.body}</p>
          <p className={styles.gapTop}>{c.vision}</p>
          <ul className={styles.ticks}>
            {c.ambitions.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className={styles.disclaimer}>
            <span className={styles.visionTag}>Vision</span> {c.disclaimer}
          </p>
        </div>
        <div className={styles.visionIllus}>
          <Image src="/illustrations/beyond-apprenticeship.svg" alt="Two people planning together beside a growing plant." width={500} height={500} unoptimized />
        </div>
      </div>
    </section>
  );
}
