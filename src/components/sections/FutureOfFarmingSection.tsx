import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home } from "@/content/site";
import styles from "./sections.module.css";

/** Long-term technology interests only. Nothing here is an existing BOYI product (PRD Decision 14). */
export function FutureOfFarmingSection() {
  const c = home.future;
  return (
    <section className={`section ${styles.darkBand}`} id="future" data-section="future" aria-labelledby="future-title">
      <div className={`container ${styles.visionGrid} ${styles.reverse}`}>
        <div className={styles.futureIllus}>
          <Image src="/illustrations/future-of-farming.svg" alt="A person looking ahead through binoculars at a rising line of growth." width={500} height={500} unoptimized />
        </div>
        <div>
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="future-title">{c.title}</h2>
          <p className={`lede ${styles.gapTop}`}>{c.body}</p>
          <ul className={styles.chips} aria-label="Long-term areas of interest">
            {c.interests.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className={styles.disclaimer}>
            <span className={styles.visionTag}>Long-term vision</span> {c.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
