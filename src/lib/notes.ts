/**
 * Note content builder + the 10% free-preview cutoff logic (FRD Page 5).
 * [CONFIG] The preview is measured in CONTENT SECTIONS (see featureFlags.previewUnit),
 * not raw page count. Replace the generated placeholder bodies with real client content
 * when the syllabus arrives — the cutoff maths and UI do not change.
 */

import { featureFlags } from "@/config/site.config";
import { getExam, getSubject } from "@/config/exams.config";
import { noteTiers } from "@/config/packages.config";

export type NoteSection = {
  id: string;
  index: number;
  title: string;
  paragraphs: string[];
  keyPoints: string[];
  callout?: string;
  isPreview: boolean;
};

export type NoteDocument = {
  subjectId: string;
  examId: string;
  subjectName: string;
  subjectNameBn: string;
  examName: string;
  partName: string;
  totalSections: number;
  previewSections: number;
  previewPercent: number;
  previewUnit: string;
  sections: NoteSection[];
  watermark: string;
};

const SECTION_TITLES = [
  "Definition, Scope and Why It Is Asked",
  "Classification and the Table Examiners Repeat",
  "Worked Example with Marks Allocation",
  "Common Mistakes and How to Avoid Them",
  "Numerical Pattern and Shortcut Method",
  "Cross-Reference with Related Subjects",
  "Past-Paper Question Mapping",
  "Memorisation Sheet (Night Bird Layer)",
  "Case-Style Application Question",
  "Rapid Revision Capsule",
];

export function previewSectionCount(totalSections: number): number {
  return Math.max(1, Math.ceil((totalSections * featureFlags.previewPercent) / 100));
}

export function buildNoteDocument(subjectId: string): NoteDocument | null {
  const subject = getSubject(subjectId);
  if (!subject) return null;
  const exam = getExam(subject.examId);
  const part = exam?.parts.find((p) => p.id === subject.partId);
  const total = subject.sectionCount;
  const previewCount = previewSectionCount(total);

  const sections: NoteSection[] = Array.from({ length: total }, (_, i) => {
    const n = i + 1;
    return {
      id: `${subject.id}-sec-${n}`,
      index: n,
      title: `Section ${n} · ${SECTION_TITLES[i % SECTION_TITLES.length]}`,
      paragraphs: [
        `Placeholder body copy for ${subject.name}, Section ${n}. This is where the client-supplied note text will render — definitions, the examiner's expected wording, and the supporting table or derivation.`,
        `${subject.nameBn} — সেকশন ${n}: এখানে ক্লায়েন্টের সরবরাহ করা মূল নোটের টেক্সট বসবে। বাংলা ও ইংরেজি উভয় টেক্সটেই লেআউট অপরিবর্তিত থাকবে।`,
        n % 3 === 0
          ? "Study note: this section is a high-repeat area. Read it once in the Ultra Premium Hand Notes, then re-read the matching capsule before the exam."
          : "Study note: attempt the matched MCQ set for this section immediately after reading — retention drops sharply if the practice is deferred.",
      ],
      keyPoints: [
        `${subject.name} · Section ${n} key point 1 (placeholder)`,
        `${subject.name} · Section ${n} key point 2 (placeholder)`,
        `${subject.name} · Section ${n} key point 3 (placeholder)`,
      ],
      callout:
        n % 4 === 0
          ? `Exam-pattern callout: a question from this section appeared in ${exam?.code ?? "the exam"} papers in 3 of the last 5 years (illustrative).`
          : undefined,
      isPreview: n <= previewCount,
    };
  });

  return {
    subjectId: subject.id,
    examId: subject.examId,
    subjectName: subject.name,
    subjectNameBn: subject.nameBn,
    examName: exam?.name ?? "",
    partName: part?.name ?? "",
    totalSections: total,
    previewSections: previewCount,
    previewPercent: featureFlags.previewPercent,
    previewUnit: featureFlags.previewUnit,
    sections,
    watermark: `BPEDIA · Free ${featureFlags.previewPercent}% preview · ${subject.id}`,
  };
}

export const collectionTierSummary = noteTiers.map((t) => ({
  name: t.name,
  durationDays: t.durationDays,
}));
