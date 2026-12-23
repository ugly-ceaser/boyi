import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pending } from "@/components/ui/Pending";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "About BOYI",
  description:
    "BOYI is an apprenticeship and human-development initiative inspired by learning through practice, mentorship and independence. Its first programme focuses on modern soilless farming.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About BOYI"
        title="Growing people, not only plants."
        lede="BOYI is an apprenticeship and human-development initiative built on learning through practical experience, mentorship, knowledge transfer and, in time, independence."
      />

      <section className={`container ${styles.body}`} aria-labelledby="believe">
        <div className={styles.twoCol}>
          <div className={styles.sticky}>
            <p className={styles.quote}>
              “We believe potential deserves an opportunity, knowledge deserves to be shared, and growth should lead to independence.”
            </p>
          </div>
          <div className={styles.prose}>
            <h2 id="believe">What we believe</h2>
            <p>
              Everyone starts somewhere. With the right opportunity, guidance, experience and environment, potential can grow into
              capability, and capability can become independence.
            </p>
            <p>
              The journey does not end when someone becomes independent. It continues when that person creates opportunities for
              others. BOYI doesn&rsquo;t just teach people how to grow things. It creates an environment where people can grow too.
            </p>

            <h2>Where the idea comes from</h2>
            <p>
              BOYI draws philosophical inspiration from the traditional Igbo apprenticeship system: a model in which people develop
              through direct experience alongside an established practitioner, and are eventually supported to establish something of
              their own.
            </p>
            <p>
              We carry that idea forward for everyone. You don&rsquo;t need to know the tradition to take part, and BOYI is open in
              spirit to people of every background who want to learn by doing.
            </p>
            <Pending block>BOYI to review this cultural-context wording, and add any history of the initiative and its founders it wishes to share.</Pending>

            <h2>Why agriculture, and why soilless farming</h2>
            <p>
              Agriculture is both what our first programme teaches and the clearest picture of what we believe. A seed needs the right
              environment, care and time to become a plant that produces seeds of its own.
            </p>
            <p>
              Our initial programme focuses on modern soilless farming, learned hands-on in a real agricultural environment associated
              with our partner, Dane Soilless Farms.
            </p>

            <h2>What comes next</h2>
            <p>
              Over time we hope to support graduates as they take their next steps towards independence, and to connect practical
              agricultural knowledge with data and intelligent farming. These are long-term ambitions, not services offered today.
            </p>

            <div className={styles.actions}>
              <ButtonLink href="/programme" track="programme_cta_clicked">
                Explore the Programme
              </ButtonLink>
              <ButtonLink href="/partners" variant="secondary" track="partnership_cta_clicked">
                Partner with BOYI
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
