import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Pending } from "@/components/ui/Pending";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the BOYI website handles the information you send us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader label="Privacy" title="Privacy Policy" />
      <section className={`container ${styles.body}`}>
        <div className={styles.prose}>
          <Pending block>
            This page must be replaced with BOYI&rsquo;s approved privacy policy before launch, reviewed for the laws that apply where
            BOYI operates. The summary below only describes how this website is built.
          </Pending>
          <h2>What the website collects</h2>
          <p>
            The partnership and contact forms collect only what you type into them: your name, email address, organisation details where
            relevant, and your message. They are used to reply to your enquiry.
          </p>
          <h2>How it is handled</h2>
          <ul>
            <li>Form submissions are validated on our server and sent to the BOYI team by email.</li>
            <li>The website does not create accounts and does not require registration to read programme information.</li>
            <li>No analytics or advertising cookies are set by this website at present.</li>
          </ul>
          <h2>Contact</h2>
          <p>
            For questions about your information, please use the <a href="/contact">contact form</a>.
          </p>
        </div>
      </section>
    </>
  );
}
