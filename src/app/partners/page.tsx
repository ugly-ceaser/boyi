import type { Metadata } from "next";
import { PartnershipForm } from "@/components/forms/PartnershipForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { home, partners } from "@/content/site";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Partner with BOYI",
  description:
    "Support practical agricultural education and talent development. Explore sponsorship, technical, agricultural, institutional and in-kind partnerships with BOYI.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  const c = home.partners;
  return (
    <>
      <PageHeader label="Our Partners" title={c.title} lede={c.body} />

      <section className={`container ${styles.body}`} aria-labelledby="ways">
        <div className={styles.twoCol}>
          <div className={styles.sticky}>
            <h2 id="ways" style={{ fontSize: "clamp(1.75rem, 2vw + 1rem, 2.5rem)" }}>
              Ways to grow together
            </h2>
            <p className="muted" style={{ marginTop: "var(--s-2)" }}>
              {partners.length > 0
                ? "We're grateful to the organisations below for supporting BOYI."
                : "BOYI lists partners here only once a partnership is formally confirmed."}
            </p>
            <ul className={styles.cards} style={{ marginTop: "var(--s-4)" }}>
              {c.categories.map((cat) => (
                <li key={cat.title}>
                  <h3>{cat.title}</h3>
                  <p className="muted">{cat.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="enquiry" className={styles.formShell}>
            <h2 style={{ fontSize: "clamp(1.5rem, 1.4vw + 1rem, 2rem)", marginBottom: "var(--s-1)" }}>Partnership enquiry</h2>
            <p className="muted" style={{ marginBottom: "var(--s-4)" }}>
              Tell us about your organisation, your interest and what you&rsquo;d like to contribute. The BOYI team will reply by email.
            </p>
            <PartnershipForm />
          </div>
        </div>
      </section>
    </>
  );
}
