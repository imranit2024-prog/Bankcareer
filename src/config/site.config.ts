/**
 * [CONFIG] Global site configuration for the BPEDIA Public Website.
 * Everything here is editable data — no page structure depends on these values.
 * Changing brand, nav, limits or the active package model requires no code change.
 */

export type NavLink = { label: string; href: string };

export const site = {
  name: "BPEDIA",
  tagline: "Your Complete Banking Exam Preparation Companion",
  headline: "Find Answers. Learn Smarter. Prepare Better.",
  heroSupport:
    "One searchable library of structured notes, MCQ practice, live classes and quick solutions for JAIBB, AIBB and DIB aspirants in Bangladesh.",
  pillars: ["Learn", "Practice", "Support"] as const,
  supportEmail: "support@bpedia.example",
  supportPhone: "+880 1XXX-XXXXXX",
  supportHours: "Sat–Thu, 9:00 AM – 9:00 PM (BST)",
  address: "Dhaka, Bangladesh (placeholder address)",
  socials: [
    { label: "Facebook", href: "https://facebook.com/", handle: "/bpedia" },
    { label: "YouTube", href: "https://youtube.com/", handle: "/@bpedia" },
    { label: "LinkedIn", href: "https://linkedin.com/", handle: "/company/bpedia" },
  ] as { label: string; href: string; handle: string }[],
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Exams", href: "/exams" },
  { label: "Notes Collection", href: "/packages" },
  { label: "Search", href: "/search" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Exams (JAIBB / AIBB / DIB)", href: "/exams" },
      { label: "Notes Collection", href: "/packages" },
      { label: "Advanced Question Search", href: "/search" },
      { label: "Live Classes & Quick Solutions", href: "/live-classes" },
    ],
  },
  {
    title: "Get Started",
    links: [
      { label: "Free Trial / Content Preview", href: "/preview/jaibb-p1-s1" },
      { label: "Register", href: "/register" },
      { label: "Login", href: "/login" },
      { label: "Checkout", href: "/checkout" },
      { label: "Student Dashboard (handoff)", href: "/dashboard" },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { label: "About BPEDIA", href: "/about" },
      { label: "Contact Support", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refund Policy", href: "/refund" },
    ],
  },
];

/**
 * [CONFIG] Feature flags — the single source of truth for every "Open Flag"
 * listed in the FRD. Flip a value here and the whole website follows.
 */
export const featureFlags = {
  /** "combined" | "perSubject" | "both" — default: build both */
  packageModel: "both" as "combined" | "perSubject" | "both",
  /** Free advanced-search limit (teaser). Dashboard offers unlimited search. */
  freeSearchLimit: 3,
  /** "account" (default) or "session" */
  freeSearchScope: "account" as "account" | "session",
  /** 10% free preview measured in content sections (not raw pages). */
  previewPercent: 10,
  previewUnit: "content-sections" as "content-sections" | "pages" | "chapters",
  /** Combined collection: all notes unlock together, each with its own countdown. */
  collectionUnlockMode: "unlock-together" as "unlock-together" | "independent",
  /** "BA" on tsp.com.bd-style cards = all-subjects bundle price. */
  baLabelMeaning: "all-subjects bundle price",
  /** No real gateway wired: checkout is a simulated flow (UI + order records). */
  paymentGateway: "simulated" as "simulated" | "sslcommerz" | "bkash" | "stripe",
  currency: "BDT",
  currencySymbol: "৳",
} as const;

/** Surfaced on /about so the client can confirm before launch. */
export const openFlags: { flag: string; defaultAssumption: string; status: string }[] = [
  {
    flag: "Final package model",
    defaultAssumption: "Both models are built: combined bundle + per-subject/BA accordion.",
    status: "Awaiting client confirmation",
  },
  {
    flag: "Combined-collection unlock behaviour",
    defaultAssumption: "All three notes unlock together; each note's own countdown (90/30/7 days) starts at purchase.",
    status: "Awaiting client confirmation",
  },
  {
    flag: "10% preview measurement unit",
    defaultAssumption: "Content sections (not pages or chapters).",
    status: "Awaiting client confirmation",
  },
  {
    flag: "Free-search limit basis",
    defaultAssumption: "3 free searches per account (per visitor session when logged out).",
    status: "Awaiting client confirmation",
  },
  {
    flag: '"BA" pricing label',
    defaultAssumption: "Read as the all-subjects bundle price on per-subject package cards.",
    status: "Awaiting client confirmation",
  },
  {
    flag: "Real subject lists / syllabus / final branding",
    defaultAssumption: 'Placeholder subjects ("Subject 1", "Subject 2" …) and working note-tier names are used everywhere.',
    status: "Awaiting client data",
  },
];
