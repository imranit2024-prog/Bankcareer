"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ExamPart } from "@/config/exams.config";

/** Part selector used when an exam has multiple parts (DIB → DIB1 / DIB2). */
export function ExamPartTabs({
  examId,
  parts,
  counts,
  activePartId,
  view,
}: {
  examId: string;
  parts: ExamPart[];
  counts: Record<string, number>;
  activePartId?: string;
  view?: string;
}) {
  if (parts.length <= 1) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Exam part</span>
      {parts.map((part) => {
        const isActive = part.id === activePartId;
        const params = new URLSearchParams({ part: part.id });
        if (view) params.set("view", view);
        return (
          <Link
            key={part.id}
            href={`/exams/${examId}?${params.toString()}`}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition",
              isActive
                ? "bg-brand-900 text-white shadow-[0_10px_24px_-16px_rgba(4,36,15,1)]"
                : "border border-ink-200 bg-white text-ink-700 hover:border-brand-300 hover:text-brand-700",
            )}
          >
            {part.name}
            <span
              className={cn(
                "metric rounded-md px-1.5 py-0.5 text-[10.5px] font-black",
                isActive ? "bg-white/15 text-white" : "bg-ink-100 text-ink-500",
              )}
            >
              {counts[part.id] ?? 0}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
