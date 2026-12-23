import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { graduateStories, home } from "@/content/site";
import styles from "./sections.module.css";

/**
 * Genuine graduate stories only (PRD Decision 11). With none published,
 * the section explains that stories will follow. No fabricated testimonials.
 */
export function GraduateStoriesSection() {
  const c = home.stories;
  return (
    <section className="section" id="stories" data-section="stories" aria-labelledby="stories-title">
      <div className="container">
        <div className={styles.sectionHead}>
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="stories-title">{c.title}</h2>
          <p className={`lede ${styles.gapTop}`}>{c.body}</p>
        </div>

        {graduateStories.length > 0 ? (
          <ul className={styles.stories}>
            {graduateStories.map((s) => (
              <li key={s.name} className={styles.story}>
                {s.photo && <Image src={s.photo} alt={`Portrait of ${s.name}`} width={480} height={600} />}
                <blockquote>
                  <p>“{s.quote}”</p>
                </blockquote>
                <p className={styles.storyName}>
                  {s.name} <span className="muted">· {s.cohort}</span>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.emptyStories}>
            <svg viewBox="0 0 120 40" aria-hidden="true" className={styles.emptyMark}>
              <path d="M4 34H116" stroke="#DCD5C4" strokeWidth="1.2" strokeLinecap="round" />
              {[20, 44, 68, 92].map((x, i) => (
                <g key={x} stroke="#1F4A36" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity={0.35 + i * 0.2}>
                  <path d={`M${x} 34v-${6 + i * 4}`} />
                  <path d={`M${x} ${30 - i * 4}c-4 0-6-2-6-5 3 0 6 2 6 5zM${x} ${28 - i * 4}c4 0 6-2 6-5-3 0-6 2-6 5z`} fill="#8AA47A" />
                </g>
              ))}
            </svg>
            <p>{c.empty}</p>
          </div>
        )}
      </div>
    </section>
  );
}
