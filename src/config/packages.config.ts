/**
 * [CONFIG] Packages, note tiers, prices and durations.
 *
 * Two package models coexist (FRD Page 3) because the client has not picked one yet:
 *  - Model A: one combined "Complete Notes Collection" bundle (three note tiers).
 *  - Model B: per-subject + all-subjects "BA" bundle accordion (tsp.com.bd reference).
 * Which one renders is controlled by `featureFlags.packageModel` in site.config.ts.
 *
 * Note-tier names ("Ultra Premium Hand Notes", "Capsule Notes", "Night Bird Notes")
 * are WORKING TITLES, not confirmed branding. Prices are placeholder values.
 */

import { exams, subjectsForExam, subjectsForPart, type Exam } from "./exams.config";

export type NoteTier = {
  id: string;
  name: string;
  nameBn: string;
  durationDays: number;
  tagline: string;
  description: string;
  benefits: string[];
  bestFor: string;
  workingTitle: boolean;
};

export const noteTiers: NoteTier[] = [
  {
    id: "ultra-premium-hand-notes",
    name: "Ultra Premium Hand Notes",
    nameBn: "আল্ট্রা প্রিমিয়াম হ্যান্ড নোটস",
    durationDays: 90,
    tagline: "90-day full syllabus handwriting-style notes",
    description:
      "The deepest tier: full-syllabus hand-written style notes with worked examples, margin summaries and exam-pattern callouts for every subject in the collection.",
    benefits: [
      "Complete syllabus coverage, subject by subject",
      "Worked examples + exam-pattern callouts",
      "Matched MCQ set for every content section",
      "Longest access window in the collection",
    ],
    bestFor: "Candidates starting 2–3 months before the exam",
    workingTitle: true,
  },
  {
    id: "capsule-notes",
    name: "Capsule Notes",
    nameBn: "ক্যাপসুল নোটস",
    durationDays: 30,
    tagline: "30-day compressed revision capsules",
    description:
      "Condensed one-topic-per-page capsules built for the final month: definitions, formulas, tables and the points examiners actually repeat.",
    benefits: ["One-page capsule per topic", "High-repeat exam points flagged", "Fast full-syllabus lap in 30 days"],
    bestFor: "Last-month revision and second attempts",
    workingTitle: true,
  },
  {
    id: "night-bird-notes",
    name: "Night Bird Notes",
    nameBn: "নাইট বার্ড নোটস",
    durationDays: 7,
    tagline: "7-day night-before crash sheets",
    description:
      "Ultra-short crash sheets for the final week — the memorisation layer: numbers, limits, sections, forms and one-line answers.",
    benefits: ["7-day crash sheets", "Memorisation-first formatting", "Print-friendly single-screen layout"],
    bestFor: "The final 7 days before exam day",
    workingTitle: true,
  },
];

export type CombinedCollection = {
  id: string;
  model: "combined";
  title: string;
  nameBn: string;
  subtitle: string;
  intro: string;
  description: string;
  price: number;
  compareAtPrice: number;
  currency: string;
  accessDays: number;
  tierIds: string[];
  examIds: string[];
  benefits: string[];
  accessConditions: string[];
  samplePreview: { title: string; lines: string[] };
};

export const combinedCollection: CombinedCollection = {
  id: "complete-notes-collection",
  model: "combined",
  title: "All-in-One Study Notes",
  nameBn: "অল-ইন-ওয়ান স্টাডি নোটস",
  subtitle: "Complete Notes Collection — JAIBB · AIBB · DIB",
  intro:
    "One purchase, three note tiers, every exam category. Sold as a single combined bundle rather than per note.",
  description:
    "The Complete Notes Collection is BPEDIA's flagship bundle. You get all three note tiers — Ultra Premium Hand Notes, Capsule Notes and Night Bird Notes — across every subject we publish for JAIBB, AIBB and DIB (Parts 1 & 2). Default assumption: all three tiers unlock together at purchase and each tier then runs its own countdown (90 / 30 / 7 days).",
  price: 2499,
  compareAtPrice: 3499,
  currency: "BDT",
  accessDays: 90,
  tierIds: noteTiers.map((t) => t.id),
  examIds: exams.map((e) => e.id),
  benefits: [
    "All three note tiers in a single purchase",
    "Every published subject across JAIBB, AIBB, DIB1 and DIB2",
    "Unlimited advanced question search inside the Student Dashboard",
    "Matched MCQ practice sets and live-class access while the bundle is active",
    "Free preview stays available on 10% of each subject before you buy",
  ],
  accessConditions: [
    "[CONFIG] Default unlock mode: all three notes unlock together; each note's own duration (90/30/7 days) counts down from the purchase date.",
    "Access is personal and non-transferable; preview content stays watermarked.",
    "Copy, download and print affordances are disabled on note content by design.",
    "Expired access can be re-activated by purchasing the collection again — history is preserved.",
    "Refunds follow the published Refund Policy.",
  ],
  samplePreview: {
    title: "Sample content preview — Subject 1 (placeholder)",
    lines: [
      "Section 1 · Definition and scope (placeholder body copy supplied by the client later).",
      "Section 2 · Key classifications and the table examiners repeat every year.",
      "Section 3 · Worked example with step-by-step marks allocation.",
    ],
  },
};

export type PackageType = {
  id: string;
  model: "perSubject";
  examId: string;
  examCode: string;
  title: string;
  nameBn: string;
  summary: string;
  perSubjectPrice: number;
  /** "BA" = all-subjects bundle price (default reading, see featureFlags.baLabelMeaning) */
  bundlePrice: number;
  bundleLabel: string;
  accessDays: number;
  includes: string[];
  subjectIds: string[];
  groupedSubjects: { partId: string; partName: string; subjectIds: string[] }[];
};

type PackageBlueprint = {
  suffix: string;
  label: string;
  labelBn: string;
  summary: string;
  perSubjectPrice: number;
  bundlePrice: number;
  accessDays: number;
  includes: string[];
};

const blueprints: PackageBlueprint[] = [
  {
    suffix: "handnotes-coaching",
    label: "Handnotes + Coaching",
    labelBn: "হ্যান্ডনোটস + কোচিং",
    summary: "Hand-written style notes for every subject plus scheduled live coaching sessions.",
    perSubjectPrice: 450,
    bundlePrice: 2700,
    accessDays: 90,
    includes: ["Hand-written style notes", "Live coaching sessions", "Matched MCQ sets", "Quick-solution priority queue"],
  },
  {
    suffix: "handnotes-only",
    label: "Handnotes only",
    labelBn: "শুধু হ্যান্ডনোটস",
    summary: "The notes layer on its own — no live classes, lowest entry price per subject.",
    perSubjectPrice: 300,
    bundlePrice: 1800,
    accessDays: 60,
    includes: ["Hand-written style notes", "Matched MCQ sets", "Standard quick-solution queue"],
  },
  {
    suffix: "capsule-notes",
    label: "Capsule Notes",
    labelBn: "ক্যাপসুল নোটস",
    summary: "Compressed 30-day revision capsules, per subject or as an all-subjects BA bundle.",
    perSubjectPrice: 200,
    bundlePrice: 1200,
    accessDays: 30,
    includes: ["One-page capsule per topic", "High-repeat exam points", "Rapid revision MCQs"],
  },
];

function buildPackageTypes(): PackageType[] {
  const list: PackageType[] = [];
  for (const exam of exams as Exam[]) {
    const allSubjectIds = subjectsForExam(exam.id).map((s) => s.id);
    const grouped = exam.parts.map((p) => ({
      partId: p.id,
      partName: p.name,
      subjectIds: subjectsForPart(p.id).map((s) => s.id),
    }));
    for (const bp of blueprints) {
      list.push({
        id: `${exam.id}-${bp.suffix}`,
        model: "perSubject",
        examId: exam.id,
        examCode: exam.code,
        title: `${exam.code} ${bp.label}`,
        nameBn: `${exam.code} ${bp.labelBn}`,
        summary: bp.summary,
        perSubjectPrice: bp.perSubjectPrice,
        bundlePrice: bp.bundlePrice,
        bundleLabel: "BA",
        accessDays: bp.accessDays,
        includes: bp.includes,
        subjectIds: allSubjectIds,
        groupedSubjects: grouped,
      });
    }
  }
  return list;
}

export const packageTypes: PackageType[] = buildPackageTypes();

export const packagesForExam = (examId: string) => packageTypes.filter((p) => p.examId === examId);
export const getPackageType = (id: string) => packageTypes.find((p) => p.id === id) ?? null;
export const getTier = (id: string) => noteTiers.find((t) => t.id === id) ?? null;

/** Package Details page (Page 4) resolves either model behind one id. */
export type AnyPackage =
  | { kind: "collection"; id: string; title: string; subtitle: string; examId: null }
  | { kind: "package"; id: string; title: string; subtitle: string; examId: string };

export const allPackageIds: string[] = [combinedCollection.id, ...packageTypes.map((p) => p.id)];

export function describePackage(id: string): AnyPackage | null {
  if (id === combinedCollection.id) {
    return { kind: "collection", id, title: combinedCollection.title, subtitle: combinedCollection.subtitle, examId: null };
  }
  const pkg = getPackageType(id);
  if (!pkg) return null;
  const exam = exams.find((e) => e.id === pkg.examId);
  return {
    kind: "package",
    id,
    title: pkg.title,
    subtitle: `${exam?.code ?? ""} · ${pkg.subjectIds.length} subjects · ${pkg.accessDays}-day access`,
    examId: pkg.examId,
  };
}
