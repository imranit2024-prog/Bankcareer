import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getSubject, subjects } from "@/config/exams.config";

export function generateStaticParams() {
  return subjects.map((subject) => ({ subjectId: subject.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ subjectId: string }> }): Promise<Metadata> {
  const { subjectId } = await params;
  const subject = getSubject(subjectId);
  if (!subject) return { title: "Preview not found" };
  return {
    title: `Free preview — ${subject.name}`,
    description: `Read the first 10% of ${subject.name} free, watermarked, before you purchase.`,
  };
}

export default function PreviewSegmentLayout({ children }: { children: ReactNode }) {
  return children;
}
