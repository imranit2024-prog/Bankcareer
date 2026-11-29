import type { Metadata } from "next";
import type { ReactNode } from "react";
import { exams, getExam } from "@/config/exams.config";

export function generateStaticParams() {
  return exams.map((exam) => ({ examId: exam.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ examId: string }> }): Promise<Metadata> {
  const { examId } = await params;
  const exam = getExam(examId);
  if (!exam) return { title: "Exam not found" };
  return {
    title: `${exam.code} — Exam Category`,
    description: `${exam.fullName}: subjects, free previews and package options on BPEDIA.`,
  };
}

export default function ExamSegmentLayout({ children }: { children: ReactNode }) {
  return children;
}
