/**
 * BOYI site content.
 *
 * All public copy lives here so it can be edited without touching layout code,
 * and so a CMS can replace this module later without a redesign.
 *
 * RULE: nothing in this file may be invented. Anything BOYI has not yet
 * confirmed is `null` / an empty list, and the UI renders an honest
 * "pending" state instead. Search for `PENDING` to find every open item.
 */

export type ApplicationStatus = "open" | "closed" | "forthcoming";

export const site = {
  name: "BOYI",
  tagline: "The Journey of Becoming.",
  description:
    "BOYI is an apprenticeship and human-development initiative. Learn modern soilless farming through hands-on experience, mentorship and practice, and grow towards independence.",
  /** Set NEXT_PUBLIC_SITE_URL in the deployment environment. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /**
   * Show "pending" markers for content BOYI still has to supply.
   * Turn off only once every PENDING item below has been resolved.
   */
  showPendingMarkers: true,
};

/* ------------------------------------------------------------------ */
/* Application status: drives every Apply CTA on the site             */
/* ------------------------------------------------------------------ */
export const application: {
  status: ApplicationStatus;
  /** External or internal URL of the confirmed application system. PENDING */
  applyUrl: string | null;
  /** Human-readable window, e.g. "Applications close 30 March". PENDING */
  note: string | null;
} = {
  status: "forthcoming", // PENDING: confirm with BOYI. Never set "open" unless genuinely open.
  applyUrl: null,
  note: null,
};

/* ------------------------------------------------------------------ */
/* Contact details: render only when BOYI supplies verified values     */
/* ------------------------------------------------------------------ */
export const contact: {
  email: string | null;
  phone: string | null;
  address: string | null;
  socials: { label: string; href: string }[];
} = {
  email: null, // PENDING
  phone: null, // PENDING
  address: null, // PENDING
  socials: [], // PENDING
};

/* ------------------------------------------------------------------ */
/* Partners & graduate stories: empty until genuine content exists     */
/* ------------------------------------------------------------------ */
export type Partner = {
  name: string;
  logo: string; // path under /public
  description: string;
  href?: string;
};

/** Approved partners only. Do not add unconfirmed organisations. */
export const partners: Partner[] = [];

export type GraduateStory = {
  name: string;
  cohort: string;
  quote: string;
  photo?: string;
  story?: string;
};

/** Genuine graduate stories only, published with consent. */
export const graduateStories: GraduateStory[] = [];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About BOYI", href: "/about" },
  { label: "The Programme", href: "/programme" },
  { label: "Our Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
] as const;

export const pathways = [
  { label: "Become an Apprentice", href: "/programme#apply" },
  { label: "Partner with BOYI", href: "/partners#enquiry" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const footerNav = [
  { label: "About BOYI", href: "/about" },
  { label: "The Programme", href: "/programme" },
  { label: "Apply Now", href: "/programme#apply" },
  { label: "Our Partners", href: "/partners" },
  { label: "Graduate Stories", href: "/#stories" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;

/* ------------------------------------------------------------------ */
/* Homepage copy (PRD v1.0, section 6)                                 */
/* ------------------------------------------------------------------ */
export const home = {
  hero: {
    title: "The Journey of Becoming.",
    support: "Learn through experience. Grow through opportunity. Become something more.",
  },
  why: {
    label: "Why BOYI exists",
    title: "Everyone has the potential to become something more.",
    subtitle: "But potential needs the right environment to grow.",
    body: [
      "Sometimes, all someone needs is an opportunity, someone willing to share their knowledge, and a place where they can learn through experience.",
      "We believe learning should go beyond observation. It should involve doing, taking responsibility, making mistakes and gradually becoming capable of building something independently.",
      "That is the idea behind BOYI.",
    ],
    principles: [
      {
        title: "Learn through practice",
        body: "Real knowledge develops through doing, observing, experiencing and applying what has been learned.",
        image: "/illustrations/learn-through-practice.svg",
        alt: "A person kneeling to plant a young seedling.",
      },
      {
        title: "Grow through mentorship",
        body: "The right guidance helps people develop confidence, understanding and practical capability.",
        image: "/illustrations/mentorship.svg",
        alt: "An experienced grower and a young learner caring for plants together.",
      },
      {
        title: "Become independent",
        body: "The ultimate objective is to develop people who can stand independently, create value and eventually create opportunities for others.",
        image: "/illustrations/independence.svg",
        alt: "A person standing on top of a fully grown plant, tending it.",
      },
    ],
    closing: "Not just learning a skill. Becoming capable of building a future.",
  },
  start: {
    label: "Your opportunity starts here",
    title: "Ready to begin your journey?",
    body: "Discover an opportunity to develop practical skills, learn from experienced practitioners and grow through hands-on agricultural experience.",
    cta: "Explore Apprenticeship Opportunities",
    aside: "You don't need to know everything to begin. You just need the willingness to learn.",
  },
  farm: {
    label: "Where the journey takes root",
    title: "An opportunity to learn. A place to grow.",
    body: "Through our partnership with Dane Soilless Farms, BOYI is creating opportunities for aspiring agricultural practitioners to learn modern farming through hands-on experience.",
    areas: [
      {
        title: "A real learning environment",
        body: "Dane Soilless Farms is the practical agricultural environment associated with the initial apprenticeship programme.",
        photo: "Dane Soilless Farms: greenhouse interior",
      },
      {
        title: "Learning from experience",
        body: "Apprentices take part in actual farming activities under the guidance of experienced practitioners.",
        photo: "Apprentices working alongside a practitioner",
      },
      {
        title: "Preparing for the future",
        body: "Modern soilless farming is an opportunity to develop practical agricultural knowledge alongside modern technology.",
        photo: "Hydroponic growing channels / seedling nursery",
      },
    ],
    closing: "Where knowledge meets practice, growth becomes possible.",
    cta: "Explore the Apprenticeship Programme",
  },
  experience: {
    label: "The apprenticeship experience",
    title: "You don't just learn about farming. You learn by farming.",
    body: "Step into a real agricultural environment where knowledge is gained through practice, experience and guidance.",
    categories: [
      {
        title: "Start with the basics",
        body: "Seeds, seedlings, growing media, nursery preparation and the fundamentals of soilless farming.",
        image: "/illustrations/start-with-basics.svg",
        alt: "Young plants growing in containers.",
      },
      {
        title: "Learn through practice",
        body: "Transplanting seedlings, maintaining growing systems and taking part in day-to-day farming operations.",
        image: "/illustrations/learn-by-doing.svg",
        alt: "A grower watering seedlings arranged on a nursery rack.",
      },
      {
        title: "Understand the science",
        body: "Nutrient solutions, water management, crop development, growing conditions and basic environmental monitoring.",
        image: "/illustrations/understand-the-science.svg",
        alt: "A drop of nutrient solution falling between two leaves.",
      },
      {
        title: "Take responsibility",
        body: "Progress towards independently monitoring crops, understanding farming operations and making informed decisions.",
        image: "/illustrations/take-responsibility.svg",
        alt: "A person reviewing a checklist of completed tasks beside a plant.",
      },
    ],
    closing: "Every task teaches something. Every experience builds capability.",
  },
  journey: {
    label: "Your journey with BOYI",
    title: "Every journey has a beginning.",
    note: "Application does not mean automatic acceptance. Selection and onboarding are separate stages.",
    stages: [
      {
        title: "Application",
        body: "Discover the opportunity, review the programme information and submit an application.",
      },
      {
        title: "Selection",
        body: "BOYI reviews applications, assesses candidates and conducts interviews where necessary. Suitable applicants are selected.",
      },
      {
        title: "Onboarding",
        body: "Successful candidates complete registration and learn the programme's expectations, training arrangements, responsibilities, environment and, where applicable, their mentors.",
      },
      {
        title: "Practical training",
        body: "Hands-on learning in the agricultural environment: taking part in farming activities and building capability step by step.",
      },
      {
        title: "Progression",
        body: "Feedback, demonstrated skills and growing responsibility. Progress may be assessed through attendance, practical work, learning outcomes and competency demonstrations.",
      },
      {
        title: "Graduation",
        body: "Participants who complete the programme graduate with practical experience and demonstrated competencies.",
      },
    ],
    cta: "Start Your Application",
  },
  become: {
    title: "The goal was never just to learn. It was to become.",
    body: "Growth is measured not only by what someone learns, but by what they eventually become capable of doing independently.",
    steps: ["Beginner", "Learner", "Practitioner", "Independent professional"],
    detail:
      "BOYI aims to develop people who can apply their knowledge, make informed decisions, solve practical problems and contribute meaningfully to agriculture.",
    graduation:
      "Graduation marks the completion of the initial apprenticeship journey. It is not the end of anyone's wider development.",
  },
  beyond: {
    label: "Our long-term vision",
    title: "Growth should open new possibilities.",
    body: "We believe the end of an apprenticeship should be the beginning of something greater. Our vision extends beyond training, towards a future where skilled practitioners can build, lead and create opportunities of their own.",
    vision: "Our long-term vision is to support graduates as they take their next steps towards independence. In time, we hope that includes:",
    ambitions: [
      "Support for graduates interested in establishing independent farms",
      "Access to further mentorship",
      "Industry connections",
      "Entrepreneurial guidance",
      "Opportunities to build independent agricultural ventures",
      "Successful practitioners mentoring future apprentices",
    ],
    disclaimer: "These are future ambitions, not services offered as part of the current programme.",
  },
  future: {
    label: "The future of farming",
    title: "Growing beyond today.",
    body: "The future of agriculture will be shaped not only by what we grow, but by how intelligently we understand and manage the environments in which we grow.",
    interests: [
      "Agricultural data collection",
      "Data-driven farming",
      "Machine learning",
      "Internet of Things (IoT)",
      "Environmental monitoring",
      "Intelligent agricultural systems",
      "Future automation and autonomous farming",
    ],
    disclaimer: "Long-term areas of interest. None of these are BOYI products or services today.",
  },
  stories: {
    label: "Voices of BOYI",
    title: "Every journey has a story.",
    body: "Behind every skill developed is a personal journey of learning, growth and becoming.",
    empty: "Our first apprentices are still on their journey. Their stories, in their own words, will appear here as the programme develops.",
  },
  partners: {
    label: "Partner with BOYI",
    title: "Great things grow when we grow together.",
    body: "Every opportunity created, every skill developed and every future agricultural practitioner empowered is made possible through collaboration.",
    supports: [
      "Agricultural education",
      "Practical skills development",
      "Modern agriculture",
      "Youth and talent development",
      "Agricultural innovation",
      "Technology and intelligent farming",
      "Sustainable agricultural opportunities",
    ],
    categories: [
      { title: "Corporate sponsors", body: "Organisations interested in supporting programme development and its impact." },
      { title: "Agricultural organisations", body: "Businesses and institutions interested in agricultural development and knowledge sharing." },
      { title: "Technology partners", body: "Organisations contributing technology, tools, infrastructure or expertise." },
      { title: "Development organisations", body: "Organisations supporting education, practical skills and agricultural development." },
      { title: "Institutional partners", body: "Educational institutions and relevant industry organisations." },
      { title: "Individual supporters", body: "People who want to support BOYI's mission." },
    ],
    cta: "Partner with BOYI",
  },
  final: {
    title: "Your journey starts with an opportunity.",
    body: "You have the potential to become something more. Take the first step towards developing practical agricultural skills and growing through experience.",
    primary: "Apply Now",
    secondary: "Learn More About the Programme",
  },
  contact: {
    title: "Have a question? Let's talk.",
    body: "Whether you're interested in becoming an apprentice, partnering with BOYI or supporting our mission, we'd love to hear from you.",
    categories: [
      {
        title: "Programme enquiries",
        body: "Applications, programme requirements, selection, training arrangements and participation.",
        href: "/contact?topic=apprenticeship",
        cta: "Ask about the programme",
      },
      {
        title: "Sponsors and partners",
        body: "Sponsorship, partnership proposals, institutional collaboration, technical and in-kind support.",
        href: "/partners#enquiry",
        cta: "Start a partnership enquiry",
      },
      {
        title: "General enquiries",
        body: "Anything else. Reach the BOYI programme team directly.",
        href: "/contact?topic=general",
        cta: "Send a message",
      },
    ],
  },
};

export const enquiryCategories = [
  { value: "apprenticeship", label: "Apprenticeship" },
  { value: "programme", label: "Programme information" },
  { value: "sponsorship", label: "Sponsorship" },
  { value: "partnership", label: "Partnership" },
  { value: "general", label: "General enquiry" },
] as const;

export const partnershipTypes = [
  { value: "financial", label: "Financial sponsorship" },
  { value: "technical", label: "Technical support" },
  { value: "agricultural", label: "Agricultural collaboration" },
  { value: "institutional", label: "Institutional partnership" },
  { value: "in-kind", label: "Equipment or in-kind support" },
  { value: "other", label: "Other" },
] as const;
