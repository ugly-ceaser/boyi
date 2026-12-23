import { SectionLabel } from "@/components/ui/SectionLabel";
import styles from "./PageHeader.module.css";

export function PageHeader({ label, title, lede, children }: { label: string; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className={styles.head}>
      <div className="container">
        <SectionLabel>{label}</SectionLabel>
        <h1 className={styles.title}>{title}</h1>
        {lede && <p className={`lede ${styles.lede}`}>{lede}</p>}
        {children}
      </div>
    </header>
  );
}
