import { home } from "@/content/site";
import styles from "./sections.module.css";

/** From apprentice to practitioner: the words themselves grow. */
export function BecomingSection() {
  const c = home.become;
  return (
    <section className="section" id="becoming" data-section="becoming" aria-labelledby="becoming-title">
      <div className="container">
        <div className={styles.sectionHead}>
          <h2 id="becoming-title">{c.title}</h2>
          <p className={`lede ${styles.gapTop}`}>{c.body}</p>
        </div>

        <ol className={styles.becoming} aria-label="The journey from beginner to independent professional">
          {c.steps.map((step, i) => (
            <li key={step} style={{ "--i": i } as React.CSSProperties} className="reveal">
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className={styles.split}>
          <p className={styles.prose}>{c.detail}</p>
          <p className={`muted ${styles.prose}`}>{c.graduation}</p>
        </div>
      </div>
    </section>
  );
}
