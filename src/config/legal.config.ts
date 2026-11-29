/**
 * [CONFIG] Legal + support copy. Placeholder text, replaceable without code changes.
 */

export type LegalSection = { heading: string; body: string[] };

export const legalPages: Record<"terms" | "privacy" | "refund", { title: string; updated: string; intro: string; sections: LegalSection[] }> = {
  terms: {
    title: "Terms of Service",
    updated: "Placeholder version — last updated 29 Nov 2026",
    intro:
      "These placeholder terms govern use of the BPEDIA Public Website, including free previews, the advanced-search teaser and purchases. Final legal text will be supplied by the client.",
    sections: [
      {
        heading: "1. What this website is",
        body: [
          "The BPEDIA Public Website is a marketing, browsing, preview and purchase surface. It is not the learning application. After a successful purchase, students are handed off to a separate Student Dashboard where real note reading, MCQ attempts, live-class joining and progress tracking take place.",
        ],
      },
      {
        heading: "2. Accounts",
        body: [
          "You may register with a name, email address, optional phone number and a password. You are responsible for keeping your credentials confidential and for activity that occurs under your account.",
          "Free advanced-search allowance is counted per account for logged-in users and per visitor session for logged-out users. This basis is configurable and may change.",
        ],
      },
      {
        heading: "3. Free preview content",
        body: [
          "The first 10% of a subject's content — measured in content sections — is available free of charge. Preview content is watermarked, and copy, download and print affordances are intentionally disabled.",
          "Preview content remains preview content whether you are logged out, logged in without a purchase, or your access has expired.",
        ],
      },
      {
        heading: "4. Purchases, access duration and expiry",
        body: [
          "Each package states its price, the subjects it covers and its access duration. Access duration starts on the date of a successful payment.",
          "For the combined Complete Notes Collection, the default behaviour is that all three note tiers unlock together and each tier runs its own countdown (90 / 30 / 7 days) from the purchase date.",
          "When access expires, purchased content returns to the preview-only state and the subject is marked Expired. Access can be restored by purchasing again.",
        ],
      },
      {
        heading: "5. Acceptable use",
        body: [
          "Content is licensed for personal exam preparation only. Redistribution, resale, scraping, screen-recording for distribution, or sharing credentials is prohibited and may result in termination of access without refund.",
        ],
      },
      {
        heading: "6. Placeholder data notice",
        body: [
          "Subject names, syllabus details, package branding, prices and durations shown on this site are placeholder values pending client confirmation. Illustrative demo screens (MCQ results, progress reports, live classes, quick solutions) are static samples and are not live data.",
        ],
      },
      {
        heading: "7. Payments",
        body: [
          "Checkout currently runs a simulated payment flow because no gateway credentials have been provided. Orders are recorded with pending, paid and failed states. A real gateway will be integrated separately without changing the checkout structure.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Placeholder version — last updated 29 Nov 2026",
    intro:
      "This placeholder policy explains what the Public Website collects and why. Final legal text will be supplied by the client.",
    sections: [
      {
        heading: "1. Information we collect",
        body: [
          "Account data: name, email address, optional phone number and a hashed password.",
          "Purchase data: order references, selected packages or subjects, amounts paid, access start and expiry dates, and payment status.",
          "Usage data for the free-search teaser: search queries, applied filters, result counts and a free-search counter.",
          "Support data: messages you send through the contact form, including your reply-to contact details.",
        ],
      },
      {
        heading: "2. Why we collect it",
        body: [
          "To authenticate you, to determine what content you may read in full versus preview, to process and record purchases, to meter the free search allowance, and to answer support requests.",
        ],
      },
      {
        heading: "3. Cookies",
        body: [
          "A single session cookie keeps you logged in. A visitor-session key is used to meter free searches for logged-out visitors. No third-party advertising cookies are set by this website.",
        ],
      },
      {
        heading: "4. Data sharing",
        body: [
          "We do not sell personal data. Payment processing partners would receive only the transaction data required to complete a payment once a real gateway is integrated.",
        ],
      },
      {
        heading: "5. Retention and your choices",
        body: [
          "Account and purchase records are retained for as long as your account exists and as required for accounting purposes. You may request deletion of your account and associated data by contacting support.",
        ],
      },
      {
        heading: "6. Contact",
        body: ["Privacy questions can be sent to the support contact details listed on the Contact page."],
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    updated: "Placeholder version — last updated 29 Nov 2026",
    intro:
      "This placeholder policy describes how refunds would work for digital exam-preparation content. Final legal text will be supplied by the client.",
    sections: [
      {
        heading: "1. Digital content and the free preview",
        body: [
          "Because 10% of every subject is available as a free preview before purchase, purchases are treated as informed decisions. Access is granted immediately on successful payment.",
        ],
      },
      {
        heading: "2. When a refund is available",
        body: [
          "Duplicate payment for the same package within the same account.",
          "A confirmed payment that did not unlock the purchased access and could not be resolved by support within 7 working days.",
          "Content materially different from what was described at checkout (for example, a different exam or subject set).",
        ],
      },
      {
        heading: "3. When a refund is not available",
        body: [
          "Change of mind after access has been granted and previewed.",
          "Partial consumption of a package or expiry of the stated access duration.",
          "Accounts terminated for sharing credentials or redistributing content.",
        ],
      },
      {
        heading: "4. Failed or incomplete payments",
        body: [
          "If a payment fails or is abandoned, no access is granted and nothing is charged. You are returned to the website with your cart preserved so you can retry. If money was debited but the order stayed pending, contact support with the order reference.",
        ],
      },
      {
        heading: "5. How to request a refund",
        body: [
          "Send your order reference, registered email and the reason for the request through the Contact page. Placeholder processing time: 7–10 working days after approval.",
        ],
      },
    ],
  },
};
