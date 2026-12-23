import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home } from "@/content/site";
import styles from "./sections.module.css";

export function ApprenticeshipExperienceSection() {
  const c = home.experience;
  return (
    <section className="section" id="experience" data-section="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className={styles.sectionHead}>
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="experience-title">{c.title}</h2>
          <p className={`lede ${styles.gapTop}`}>{c.body}</p>
        </div>

        <ol className={styles.experience}>
          {c.categories.map((cat) => (
            <li key={cat.title} className={`reveal ${styles.expItem}`}>
              <div className={styles.expIllus}>
                <Image src={cat.image} alt={cat.alt} width={500} height={500} unoptimized />
              </div>
              <div>
                <h3>{cat.title}</h3>
                <p className="muted">{cat.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className={`closing-line ${styles.closing}`}>{c.closing}</p>
      </div>
    </section>
  );
}
