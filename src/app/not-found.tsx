import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "40rem" }}>
        <p className="label">Not found</p>
        <h1 style={{ fontSize: "clamp(2.25rem, 4vw + 1rem, 3.5rem)" }}>This path hasn&rsquo;t grown yet.</h1>
        <p className="lede" style={{ marginTop: "var(--s-3)" }}>
          The page you were looking for doesn&rsquo;t exist. Let&rsquo;s get you back to the beginning.
        </p>
        <div style={{ marginTop: "var(--s-4)" }}>
          <ButtonLink href="/">Back to the homepage</ButtonLink>
        </div>
      </div>
    </section>
  );
}
