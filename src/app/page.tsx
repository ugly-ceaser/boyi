import { ApprenticeJourneyTimeline } from "@/components/sections/ApprenticeJourneyTimeline";
import { ApprenticeshipExperienceSection } from "@/components/sections/ApprenticeshipExperienceSection";
import { BecomingSection } from "@/components/sections/BecomingSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EarlyApplicationCTA } from "@/components/sections/EarlyApplicationCTA";
import { FinalApplicationCTA } from "@/components/sections/FinalApplicationCTA";
import { FutureOfFarmingSection } from "@/components/sections/FutureOfFarmingSection";
import { GraduateStoriesSection } from "@/components/sections/GraduateStoriesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndependenceSection } from "@/components/sections/IndependenceSection";
import { PartnerFarmSection } from "@/components/sections/PartnerFarmSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { SponsorsSection } from "@/components/sections/SponsorsSection";
import { JourneyTree } from "@/components/tree/JourneyTree";
import { site } from "@/content/site";
import styles from "./home.module.css";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BOYI",
  slogan: "The Journey of Becoming.",
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/boyi-logo.svg`,
};

/**
 * The homepage is one story: Feel → Understand → Discover → Experience →
 * Participate → Grow → Contribute. Section order follows PRD section 6.
 * One tree grows alongside the content as the visitor scrolls: seed → roots →
 * shoot → stem → branches → canopy (see components/tree).
 */
export default function HomePage() {
  return (
    <div className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      <div className={styles.content}>
        <HeroSection />
        <PhilosophySection />
        <EarlyApplicationCTA />
        <PartnerFarmSection />
        <ApprenticeshipExperienceSection />
        <ApprenticeJourneyTimeline glyphs={false} />
        <BecomingSection />
        <IndependenceSection />
        <FutureOfFarmingSection />
        <GraduateStoriesSection />
        <SponsorsSection />
        <FinalApplicationCTA />
        <ContactSection />
      </div>
      <JourneyTree />
    </div>
  );
}
