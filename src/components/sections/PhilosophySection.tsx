import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home } from "@/content/site";
import styles from "./sections.module.css";

export function PhilosophySection() {
  const c = home.why;
  return (
    <section className="section" id="why" data-section="why" aria-labelledby="why-title">
      <div className="container">
        <div className={styles.split}>
          <div>
            <SectionLabel>{c.label}</SectionLabel>
            <h2 id="why-title">{c.title}</h2>
            <p className={styles.subtitle}>{c.subtitle}</p>
          </div>
          <div className={`stack ${styles.prose}`}>
            {c.body.map((p, i) => (
              <p key={i} className={i === c.body.length - 1 ? styles.emphasis : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <ol className={styles.principles}>
          {c.principles.map((p) => (
            <li key={p.title} className={`reveal ${styles.principle}`}>
              <div className={styles.illus}>
                <Image src={p.image} alt={p.alt} width={500} height={500} unoptimized />
              </div>
              <h3>{p.title}</h3>
              <p className="muted">{p.body}</p>
            </li>
          ))}
        </ol>

        <p className={`closing-line ${styles.closing}`}>{c.closing}</p>
      </div>
    </section>
  );
}
