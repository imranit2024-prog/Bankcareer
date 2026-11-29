/**
 * [CONFIG] Marketing + preview content for the Public Website.
 * All numbers below (scores, prices, durations, class times) are illustrative
 * placeholders fed to static demo UI — never live data.
 */

export type Feature = {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  icon: "notes" | "mcq" | "live" | "solution" | "search";
  stat: string;
  statLabel: string;
};

export const features: Feature[] = [
  {
    id: "structured-notes",
    title: "Structured Notes",
    titleBn: "গুছানো নোটস",
    description:
      "Every subject is broken into numbered content sections with summaries, tables and exam-pattern callouts — the same structure across JAIBB, AIBB and DIB.",
    icon: "notes",
    stat: "20+",
    statLabel: "sections per subject",
  },
  {
    id: "mcq-practice",
    title: "MCQ Practice Tests",
    titleBn: "এমসিকিউ প্র্যাকটিস",
    description:
      "Timed multiple-choice sets mapped to each note section, with instant explanations and an improvement report after every attempt.",
    icon: "mcq",
    stat: "80+",
    statLabel: "MCQs per subject",
  },
  {
    id: "live-classes",
    title: "Live Classes",
    titleBn: "লাইভ ক্লাস",
    description:
      "Scheduled instructor-led sessions for the topics candidates get stuck on. Recorded links are handed to purchased students in the Dashboard.",
    icon: "live",
    stat: "Weekly",
    statLabel: "class cadence",
  },
  {
    id: "quick-solutions",
    title: "Quick Solutions",
    titleBn: "কুইক সলিউশন",
    description:
      "Post a question, get a worked solution with explanation and tags — so one doubt never costs you a whole study evening.",
    icon: "solution",
    stat: "< 24h",
    statLabel: "typical response",
  },
  {
    id: "advanced-search",
    title: "Advanced Question Search",
    titleBn: "অ্যাডভান্সড সার্চ",
    description:
      "Level → Subject → Category → Subcategory → Module → Exam Part → Question No. Drill straight to a past question and its explanation.",
    icon: "search",
    stat: "3 free",
    statLabel: "searches before upgrade",
  },
];

export type Step = { id: string; title: string; description: string };

export const howToStartSteps: Step[] = [
  { id: "explore", title: "Explore", description: "Pick your exam — JAIBB, AIBB or DIB (Parts 1 & 2)." },
  { id: "trial", title: "Trial", description: "Read the free 10% preview of any subject and try 3 free searches." },
  { id: "purchase", title: "Purchase", description: "Choose a combined collection or per-subject / BA bundle and check out." },
  { id: "learn", title: "Learn", description: "Unlock the full notes and hand off to the Student Dashboard." },
  { id: "practice", title: "Practice", description: "Attempt matched MCQ sets and join live classes." },
  { id: "improve", title: "Improve", description: "Read your progress report and repeat weak sections." },
];

export type Testimonial = { id: string; name: string; role: string; exam: string; quote: string; rating: number };

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Placeholder Student A",
    role: "Officer, private bank",
    exam: "JAIBB",
    quote:
      "The section-wise notes meant I could finish a subject in one sitting. The 10% preview convinced me before I paid.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Placeholder Student B",
    role: "Senior officer",
    exam: "AIBB",
    quote:
      "Search by question number saved me hours — I could jump straight to a past question and its explanation.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Placeholder Student C",
    role: "Probationary officer",
    exam: "DIB Part 2",
    quote:
      "Night Bird Notes in the last week were exactly the memorisation layer I needed. (Sample testimonial — real quotes to be supplied.)",
    rating: 4,
  },
];

export type Faq = { id: string; group: "general" | "packages" | "preview" | "search" | "payment"; q: string; a: string };

export const faqs: Faq[] = [
  {
    id: "faq-1",
    group: "general",
    q: "What is BPEDIA?",
    a: "BPEDIA is an exam-preparation platform for Bangladesh's banking-sector diploma exams: JAIBB, AIBB and DIB (Parts 1 & 2). It combines structured notes (Learn), MCQ tests (Practice), and live classes plus quick solutions (Support) behind one searchable library.",
  },
  {
    id: "faq-2",
    group: "general",
    q: "Is the Public Website the same as the learning app?",
    a: "No. This website is where you explore exams, read free previews, try the search teaser, and purchase. After a successful payment you are handed off to the separate Student Dashboard, where real note reading, MCQ attempts, live-class joining and progress tracking happen.",
  },
  {
    id: "faq-3",
    group: "packages",
    q: "What is the difference between the Complete Notes Collection and per-subject packages?",
    a: "The Complete Notes Collection (Model A) is one combined purchase containing all three note tiers — Ultra Premium Hand Notes (90 days), Capsule Notes (30 days) and Night Bird Notes (7 days). Per-subject packages (Model B) let you buy a single subject at the per-subject price, or every subject of an exam at the 'BA' bundle price. [CONFIG] Both models are currently live until the client confirms a final one.",
  },
  {
    id: "faq-4",
    group: "packages",
    q: "What does the 'BA' price mean on package cards?",
    a: "By default we read 'BA' as the all-subjects bundle price for that exam — one payment covering every subject in the package instead of paying per subject. This is an open flag and can be re-labelled without a code change.",
  },
  {
    id: "faq-5",
    group: "packages",
    q: "Do all three notes unlock together in the combined collection?",
    a: "Default assumption: yes — all three tiers unlock at purchase, and each tier then runs its own countdown (90 / 30 / 7 days) from the purchase date. If the client prefers independent unlocks, that is a configuration change.",
  },
  {
    id: "faq-6",
    group: "preview",
    q: "How much can I read for free?",
    a: "The first 10% of a subject's content, measured by content section (not raw page count). Below the cutoff you will see a 'Premium Content Locked' banner with a purchase call to action.",
  },
  {
    id: "faq-7",
    group: "preview",
    q: "Why is the preview watermarked and why can't I download or print it?",
    a: "Preview content carries a watermark overlay and the UI intentionally offers no copy, download or print controls, for logged-out visitors and logged-in non-purchasing students alike.",
  },
  {
    id: "faq-8",
    group: "search",
    q: "How many free searches do I get?",
    a: "3 by default — counted per account when you are logged in, and per visitor session when you are not. Once the limit is reached you get a clear upgrade prompt, never a silent dead end. Unlimited search is a Student Dashboard feature.",
  },
  {
    id: "faq-9",
    group: "search",
    q: "What filters can I use in Category Search?",
    a: "Cascading dropdowns: Level → Subject → Category → Subcategory → Module → Exam Part → Question No. Each list only shows options valid for the selection before it.",
  },
  {
    id: "faq-10",
    group: "payment",
    q: "Which payment methods are supported?",
    a: "Checkout currently runs a simulated gateway flow (UI, order record and success/failure states) because no gateway credentials have been provided. Real gateway integration is a separate task; the checkout page structure will not need to change.",
  },
  {
    id: "faq-11",
    group: "payment",
    q: "What happens if my payment fails?",
    a: "You are returned to the Public Website with your cart preserved and a clear retry path. Nothing is unlocked until an order is marked paid.",
  },
  {
    id: "faq-12",
    group: "payment",
    q: "What happens after a successful payment?",
    a: "You see a confirmation screen with a 'Start Preparation' button. That button is the handoff point into the Student Dashboard — the Dashboard itself is not part of this build, so it routes to a clearly labelled placeholder route.",
  },
  {
    id: "faq-13",
    group: "general",
    q: "Are the subject names on this site final?",
    a: "No. Real syllabus data has not been supplied yet, so subjects appear as clearly-labelled placeholders ('Subject 1', 'Subject 2', …). Subject lists are data-driven and can be swapped in without touching page structure.",
  },
];

export const faqsByGroup = (group: Faq["group"]) => faqs.filter((f) => f.group === group);

export type LiveClass = {
  id: string;
  topic: string;
  topicBn: string;
  exam: string;
  date: string;
  time: string;
  durationMins: number;
  instructor: string;
  instructorInitials: string;
  instructorRole: string;
  seatsLeft: number;
  status: "upcoming" | "open" | "recorded";
};

export const liveClasses: LiveClass[] = [
  {
    id: "lc1",
    topic: "Sample Class: Subject 1 — High-Repeat Questions Walkthrough",
    topicBn: "নমুনা ক্লাস: বিষয় ১",
    exam: "JAIBB",
    date: "Sat, 05 Dec 2026",
    time: "8:00 PM",
    durationMins: 90,
    instructor: "Instructor Placeholder A",
    instructorInitials: "IA",
    instructorRole: "Faculty — Banking & Finance",
    seatsLeft: 42,
    status: "upcoming",
  },
  {
    id: "lc2",
    topic: "Sample Class: Subject 3 — Numerical Problem Solving",
    topicBn: "নমুনা ক্লাস: বিষয় ৩",
    exam: "AIBB",
    date: "Mon, 07 Dec 2026",
    time: "9:30 PM",
    durationMins: 60,
    instructor: "Instructor Placeholder B",
    instructorInitials: "IB",
    instructorRole: "Faculty — Credit & Risk",
    seatsLeft: 18,
    status: "open",
  },
  {
    id: "lc3",
    topic: "Sample Class: DIB Part 2 — Case Study Framing",
    topicBn: "নমুনা ক্লাস: ডিআইবি পর্ব ২",
    exam: "DIB Part 2",
    date: "Wed, 09 Dec 2026",
    time: "10:00 PM",
    durationMins: 75,
    instructor: "Instructor Placeholder C",
    instructorInitials: "IC",
    instructorRole: "Faculty — Bank Management",
    seatsLeft: 0,
    status: "recorded",
  },
];

export type QuickSolution = {
  id: string;
  question: string;
  exam: string;
  subject: string;
  askedBy: string;
  answeredIn: string;
  answer: string;
  explanation: string[];
  tags: string[];
};

export const quickSolutions: QuickSolution[] = [
  {
    id: "qs1",
    question:
      "Sample question (placeholder): Define the term used in Section 2 of Subject 1 and list its two classifications as asked in past papers.",
    exam: "JAIBB",
    subject: "Subject 1",
    askedBy: "Anonymous candidate",
    answeredIn: "6 hours",
    answer:
      "Sample answer: the term refers to the placeholder definition supplied in the notes; its two classifications are Classification A and Classification B.",
    explanation: [
      "Step 1 — Restate the definition exactly as the examiner's model answer words it (2 marks).",
      "Step 2 — Name both classifications and give one distinguishing feature each (3 marks).",
      "Step 3 — Close with the one-line exam-pattern callout from the Capsule Notes (1 mark).",
      "Common mistake: candidates list classifications without the distinguishing feature and lose the marks allocated to it.",
    ],
    tags: ["JAIBB", "Subject 1", "Section 2", "Definition", "Past-paper repeat"],
  },
];

/** Static MCQ demo — illustrative numbers only, clearly not live data. */
export const mcqDemo = {
  setId: "demo-set",
  title: "Sample MCQ Set — Subject 1 (demo)",
  exam: "JAIBB",
  timeLimitMins: 10,
  questions: [
    {
      id: "q1",
      text: "Placeholder MCQ 1: Which option correctly completes the definition given in Section 2 of Subject 1?",
      options: ["Option A (placeholder)", "Option B (placeholder)", "Option C (placeholder)", "Option D (placeholder)"],
      correctIndex: 1,
      explanation: "Sample explanation: Option B matches the wording used in the model answer and the note's exam-pattern callout.",
      tags: ["Subject 1", "Section 2", "Definition"],
    },
    {
      id: "q2",
      text: "Placeholder MCQ 2: Which classification applies when the condition in the worked example is reversed?",
      options: ["Classification A", "Classification B", "Both A and B", "Neither A nor B"],
      correctIndex: 2,
      explanation: "Sample explanation: reversing the condition satisfies both classifications — the worked example in Section 3 shows the derivation step by step.",
      tags: ["Subject 1", "Section 3", "Application"],
    },
    {
      id: "q3",
      text: "Placeholder MCQ 3: Which figure is repeated most often in past JAIBB papers for this topic?",
      options: ["Figure 12 (placeholder)", "Figure 25 (placeholder)", "Figure 40 (placeholder)", "Figure 75 (placeholder)"],
      correctIndex: 0,
      explanation: "Sample explanation: the memorisation sheet in Night Bird Notes flags this figure as a high-repeat value.",
      tags: ["Subject 1", "High-repeat", "Memorisation"],
    },
  ],
  resultSample: {
    score: 2,
    total: 3,
    percent: 67,
    timeTaken: "4m 12s",
    accuracyTrend: "+8% vs. previous attempt",
    weakestSection: "Section 3 — Application questions",
    recommendation: "Re-read Section 3 of the Ultra Premium Hand Notes, then attempt the matched MCQ set again.",
    sectionWise: [
      { section: "Section 1", correct: 1, total: 1, percent: 100 },
      { section: "Section 2", correct: 1, total: 1, percent: 100 },
      { section: "Section 3", correct: 0, total: 1, percent: 0 },
    ],
  },
};

/** Static Dashboard progress illustration — NOT a real widget (Dashboard is out of scope). */
export const progressPreview = {
  disclaimer:
    "Illustrative preview only — real preparation tracking lives in the Student Dashboard, which is outside this build.",
  overall: 68,
  daysLeft: 34,
  studyStreak: 9,
  mcqAttempted: 240,
  mcqAccuracy: 71,
  liveClassesAttended: 6,
  exams: [
    { name: "JAIBB", readiness: 82, tone: "#12a150" },
    { name: "AIBB", readiness: 64, tone: "#f2620f" },
    { name: "DIB Part 1", readiness: 55, tone: "#0b7a3b" },
    { name: "DIB Part 2", readiness: 41, tone: "#7a3fb8" },
  ],
  weekly: [
    { day: "Sat", mins: 65 },
    { day: "Sun", mins: 40 },
    { day: "Mon", mins: 90 },
    { day: "Tue", mins: 30 },
    { day: "Wed", mins: 75 },
    { day: "Thu", mins: 55 },
    { day: "Fri", mins: 20 },
  ],
  weakAreas: [
    { subject: "Subject 3", section: "Section 3", accuracy: 38 },
    { subject: "Subject 5", section: "Section 2", accuracy: 45 },
    { subject: "Subject 2", section: "Section 6", accuracy: 52 },
  ],
};

export const aboutContent = {
  intro:
    "BPEDIA exists for one reason: banking-exam candidates in Bangladesh lose more time hunting for material than actually studying. We put every note, MCQ, live class and answered question for JAIBB, AIBB and DIB into one searchable library.",
  whoFor: [
    "Junior and probationary officers preparing for JAIBB",
    "Officers moving up to AIBB associate level",
    "Senior officers sitting DIB Part 1 and Part 2",
    "Banking students who want a single, exam-pattern-driven source",
  ],
  whyItHelps: [
    "Learn — structured, section-wise notes in three tiers so you can go deep or revise fast",
    "Practice — MCQ sets mapped to each section, with explanations and improvement reports",
    "Support — live classes for stuck topics and quick solutions for single doubts",
    "Find — advanced question search that drills from level down to question number",
  ],
  principles: [
    "Show before you sell: 10% of every subject stays free to preview, and search is free to try.",
    "Numbers up front: price, duration and coverage are always visible, never buried.",
    "No surprises after payment: access duration and unlock behaviour are stated before checkout.",
  ],
};

export const contactTopics = [
  "Purchase & payment help",
  "Access / expiry problem",
  "Notes or content feedback",
  "Live class schedule",
  "Partnership or institutional enquiry",
  "Something else",
];
