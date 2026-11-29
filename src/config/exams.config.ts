/**
 * [CONFIG] Exams + subjects.
 * Real syllabus data has NOT been supplied by the client yet, so every subject is a
 * clearly-labelled placeholder ("Subject 1", "Subject 2", …). Replace the generated
 * list with real rows when the syllabus arrives — no page/component change needed.
 */

export type ExamPart = {
  id: string;
  name: string;
  nameBn: string;
  note?: string;
};

export type Exam = {
  id: string;
  code: string;
  name: string;
  nameBn: string;
  fullName: string;
  shortDescription: string;
  description: string;
  accent: string; // tailwind-friendly hex used for card chrome
  parts: ExamPart[];
  meta: { level: string; audience: string; updatedAt: string };
};

export type Subject = {
  id: string;
  examId: string;
  partId: string;
  name: string;
  nameBn: string;
  /** true while the client has not supplied the real syllabus */
  placeholder: true;
  previewAvailable: boolean;
  /** total content sections; the free preview unlocks the first ~10% */
  sectionCount: number;
  topics: number;
  mcqCount: number;
};

export const exams: Exam[] = [
  {
    id: "jaibb",
    code: "JAIBB",
    name: "JAIBB",
    nameBn: "জেএআইবিবি",
    fullName: "Junior Associate of the Institute of Bankers, Bangladesh",
    shortDescription: "Entry-level banking diploma exam for junior officers and probationers.",
    description:
      "JAIBB is the entry-level qualification of the Institute of Bankers, Bangladesh. It covers the foundational banking, accounting and financial-management syllabus that most bank officers sit for early in their career. BPEDIA groups every JAIBB note, MCQ set and live class under this category.",
    accent: "#12a150",
    parts: [{ id: "jaibb-p1", name: "JAIBB (Single Part)", nameBn: "জেএআইবিবি", note: "One combined paper set" }],
    meta: { level: "Level 1 — Entry", audience: "Junior / probationary officers", updatedAt: "Placeholder — awaiting syllabus" },
  },
  {
    id: "aibb",
    code: "AIBB",
    name: "AIBB",
    nameBn: "এআইবিবি",
    fullName: "Associate of the Institute of Bankers, Bangladesh",
    shortDescription: "Associate-level exam for officers moving into mid-level banking roles.",
    description:
      "AIBB is the associate-level qualification and the usual next step after JAIBB. The syllabus widens into advanced banking law, credit, risk and management topics. Use this category to browse AIBB subjects, packages and free previews.",
    accent: "#f2620f",
    parts: [{ id: "aibb-p1", name: "AIBB (Single Part)", nameBn: "এআইবিবি", note: "One combined paper set" }],
    meta: { level: "Level 2 — Associate", audience: "Officers & senior officers", updatedAt: "Placeholder — awaiting syllabus" },
  },
  {
    id: "dib",
    code: "DIB",
    name: "DIB",
    nameBn: "ডিআইবি",
    fullName: "Diploma of the Institute of Bankers, Bangladesh",
    shortDescription: "Diploma-level exam, delivered as two selectable parts: DIB1 and DIB2.",
    description:
      "DIB is the diploma-level qualification, delivered in two parts. DIB Part 1 and DIB Part 2 are selectable inside this single page template — each part has its own subject list, packages and previews, while the DIB category stays one browsable entry point.",
    accent: "#0b7a3b",
    parts: [
      { id: "dib1", name: "DIB Part 1", nameBn: "ডিআইবি পর্ব ১", note: "Select a part to see its subjects" },
      { id: "dib2", name: "DIB Part 2", nameBn: "ডিআইবি পর্ব ২", note: "Select a part to see its subjects" },
    ],
    meta: { level: "Level 3 — Diploma", audience: "Senior officers & specialists", updatedAt: "Placeholder — awaiting syllabus" },
  },
];

const SUBJECT_COUNTS: Record<string, number> = {
  "jaibb-p1": 6,
  "aibb-p1": 7,
  dib1: 5,
  dib2: 5,
};

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (n: number) => String(n).split("").map((d) => BN_DIGITS[Number(d)] ?? d).join("");

function buildSubjects(): Subject[] {
  const list: Subject[] = [];
  for (const exam of exams) {
    for (const part of exam.parts) {
      const count = SUBJECT_COUNTS[part.id] ?? 5;
      for (let i = 1; i <= count; i += 1) {
        list.push({
          id: `${part.id}-s${i}`,
          examId: exam.id,
          partId: part.id,
          name: `Subject ${i}`,
          nameBn: `বিষয় ${toBn(i)}`,
          placeholder: true,
          // [CONFIG] which subjects expose a free 10% preview
          previewAvailable: i === 1 || i === 4,
          sectionCount: 20 + i * 2,
          topics: 12 + i * 3,
          mcqCount: 80 + i * 20,
        });
      }
    }
  }
  return list;
}

export const subjects: Subject[] = buildSubjects();

export const getExam = (id: string) => exams.find((e) => e.id === id) ?? null;
export const getPart = (partId: string) =>
  exams.flatMap((e) => e.parts.map((p) => ({ exam: e, part: p }))).find((x) => x.part.id === partId) ?? null;
export const getSubject = (id: string) => subjects.find((s) => s.id === id) ?? null;
export const subjectsForExam = (examId: string, partId?: string) =>
  subjects.filter((s) => s.examId === examId && (!partId || s.partId === partId));
export const subjectsForPart = (partId: string) => subjects.filter((s) => s.partId === partId);
