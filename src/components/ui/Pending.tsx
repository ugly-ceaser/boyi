import { site } from "@/content/site";
import styles from "./Pending.module.css";

/**
 * Marks content BOYI still has to supply. Rendered only while
 * `site.showPendingMarkers` is on, so placeholders are never mistaken
 * for verified information.
 */
export function Pending({ children, block = false }: { children: React.ReactNode; block?: boolean }) {
  if (!site.showPendingMarkers) return null;
  const Tag = block ? "p" : "span";
  return (
    <Tag className={block ? `${styles.pending} ${styles.block}` : styles.pending}>
      <span className={styles.tag}>Pending</span> {children}
    </Tag>
  );
}

/** Honest image slot for real photography that has not been supplied yet. */
export function PhotoSlot({ label, ratio = "4 / 3" }: { label: string; ratio?: string }) {
  return (
    <figure className={styles.photo} style={{ aspectRatio: ratio }}>
      <svg className={styles.photoIcon} viewBox="0 0 40 32" aria-hidden="true">
        <rect x="1" y="5" width="38" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="18" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 5l3-4h8l3 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <figcaption>
        <span className={styles.photoKicker}>Real photograph needed</span>
        <span>{label}</span>
      </figcaption>
    </figure>
  );
}
