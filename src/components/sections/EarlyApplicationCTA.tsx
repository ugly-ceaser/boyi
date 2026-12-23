import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { home } from "@/content/site";
import { ApplicationStatusNote } from "./ApplicationStatus";
import styles from "./sections.module.css";

export function EarlyApplicationCTA() {
  const c = home.start;
  return (
    <section className={`section ${styles.startBand}`} id="start" data-section="start" aria-labelledby="start-title">
      <div className={`container ${styles.startGrid}`}>
        <div>
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="start-title">{c.title}</h2>
          <p className={`lede ${styles.gapTop}`}>{c.body}</p>
          <div className={styles.ctaRow}>
            <ButtonLink href="/programme" size="lg" track="programme_cta_clicked">
              {c.cta}
            </ButtonLink>
          </div>
          <ApplicationStatusNote withAction />
        </div>
        <div className={styles.startAside}>
          <Image src="/illustrations/opportunity.svg" alt="People welcoming a newcomer with a handshake." width={500} height={500} unoptimized />
          <p className={styles.quote}>{c.aside}</p>
        </div>
      </div>
    </section>
  );
}
