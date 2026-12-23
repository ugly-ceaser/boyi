import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pending } from "@/components/ui/Pending";
import { contact, home } from "@/content/site";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about the BOYI apprenticeship, partnerships or our mission? Send the BOYI team a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const c = home.contact;
  return (
    <>
      <PageHeader label="Contact" title={c.title} lede={c.body} />

      <section className={`container ${styles.body}`} aria-labelledby="send">
        <div className={styles.twoCol}>
          <div className={styles.sticky}>
            <ul className={styles.cards}>
              {c.categories.map((cat) => (
                <li key={cat.title}>
                  <h3>{cat.title}</h3>
                  <p className="muted">{cat.body}</p>
                  {cat.href.startsWith("/partners") && (
                    <ButtonLink href={cat.href} variant="text" track="partnership_cta_clicked">
                      Use the partnership form
                    </ButtonLink>
                  )}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "var(--s-4)" }}>
              {contact.email ? (
                <p>
                  Or email <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              ) : (
                <Pending block>Verified BOYI email address, phone number and social profiles.</Pending>
              )}
            </div>
          </div>

          <div className={styles.formShell}>
            <h2 id="send" style={{ fontSize: "clamp(1.5rem, 1.4vw + 1rem, 2rem)", marginBottom: "var(--s-4)" }}>
              Send us a message
            </h2>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
