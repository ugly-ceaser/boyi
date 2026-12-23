import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Pending } from "@/components/ui/Pending";
import { contact, footerNav, pathways, site } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const hasContact = contact.email || contact.phone || contact.address || contact.socials.length > 0;
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Logo variant="full" tone="reversed" className={styles.logo} />
          <p className={styles.tagline}>{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className={styles.col}>
          <p className={styles.heading}>Explore</p>
          <ul>
            {footerNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <p className={styles.heading}>Get involved</p>
          <ul>
            {pathways.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <p className={styles.heading}>Contact</p>
          {hasContact ? (
            <ul>
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone.replace(/\s+/g, "")}`}>{contact.phone}</a>
                </li>
              )}
              {contact.address && <li>{contact.address}</li>}
              {contact.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener noreferrer" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <p className={styles.small}>
                <Link href="/contact">Send us a message</Link>
              </p>
              <Pending>Verified email, phone and social links from BOYI.</Pending>
            </>
          )}
        </div>
      </div>

      <div className={`container ${styles.base}`}>
        <p>
          © <CopyrightYear /> BOYI
        </p>
        <p>
          Illustrations by{" "}
          <a href="https://storyset.com/" rel="noopener noreferrer" target="_blank">
            Storyset
          </a>
        </p>
      </div>
    </footer>
  );
}

/** Cached so pages stay static; refreshed on the next build/revalidation. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
