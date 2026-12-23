import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ApplicationStatusNote } from "@/components/sections/ApplicationStatus";
import { ApprenticeJourneyTimeline } from "@/components/sections/ApprenticeJourneyTimeline";
import { ApprenticeshipExperienceSection } from "@/components/sections/ApprenticeshipExperienceSection";
import { PartnerFarmSection } from "@/components/sections/PartnerFarmSection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pending } from "@/components/ui/Pending";
import { application } from "@/content/site";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "The Apprenticeship Programme",
  description:
    "Learn modern soilless farming by doing it: seeds and nursery work, hydroponic growing systems, nutrient and water management, and growing responsibility, under the guidance of experienced practitioners.",
  alternates: { canonical: "/programme" },
};

export default function ProgrammePage() {
  const open = application.status === "open" && application.applyUrl;
  return (
    <>
      <PageHeader
        label="The Programme"
        title="Learn modern farming by farming."
        lede="A hands-on apprenticeship in soilless agriculture. Read everything here before you apply. No account is needed to explore."
      >
        <ApplicationStatusNote />
      </PageHeader>

      <ApprenticeshipExperienceSection />
      <PartnerFarmSection />
      <ApprenticeJourneyTimeline />

      <section id="apply" className={`section ${styles.apply}`} data-section="apply" aria-labelledby="apply-title">
        <div className={`container ${styles.applyCard}`}>
          <div>
            <p className="label">Apply</p>
            <h2 id="apply-title">{open ? "Start your application." : "Applications aren't open yet."}</h2>
            <p className="lede" style={{ marginTop: "var(--s-3)" }}>
              {open
                ? "Applying is the first step. BOYI reviews every application, and selection and onboarding follow as separate stages."
                : "We'll share dates here as soon as they're confirmed. Leave your details and we'll let you know when applications open."}
            </p>
            <ApplicationStatusNote />
            <div className={styles.actions}>
              {open ? (
                <ButtonLink href={application.applyUrl!} size="lg" track="apply_clicked">
                  Apply Now
                </ButtonLink>
              ) : (
                <ButtonLink href="/contact?topic=apprenticeship" size="lg" track="apply_clicked">
                  Register your interest
                </ButtonLink>
              )}
              <ButtonLink href="/contact?topic=programme" variant="secondary" size="lg">
                Ask a question
              </ButtonLink>
            </div>
          </div>
          <div>
            <h3 style={{ marginBottom: "var(--s-3)" }}>What happens after you apply</h3>
            <ol className={styles.steps}>
              <li>BOYI reviews your application.</li>
              <li>Shortlisted candidates may be invited to an interview.</li>
              <li>Selected applicants are invited to onboarding: registration, expectations and training arrangements.</li>
              <li>Practical training begins in the agricultural environment.</li>
            </ol>
            <div style={{ marginTop: "var(--s-4)", display: "grid", gap: "0.75rem" }}>
              <Pending block>Eligibility requirements and application questions, to be confirmed by BOYI.</Pending>
              <Pending block>Programme length, schedule, location details and any costs or stipends, to be confirmed by BOYI.</Pending>
              <Pending block>The application system or form to link to once applications open.</Pending>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
