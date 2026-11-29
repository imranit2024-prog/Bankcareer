import Link from "next/link";
import { BookOpen, ChevronRight, Layers, ListChecks } from "lucide-react";
import type { Exam } from "@/config/exams.config";
import { packagesForExam } from "@/config/packages.config";
import { previewSectionCount } from "@/lib/notes";
import type { AccessStatus } from "@/lib/types";
import { subjectStatus, type AccessSnapshot } from "@/lib/demo-access";
import { ConfigTag, EmptyState, StatusPill } from "@/components/ui";
import { SubjectActions } from "@/components/subject-actions";

/**
 * [CONFIG]-driven subject list for an Exam Category page (FRD Page 2).
 * Rows are rendered from data — never hardcoded subject names.
 */
export function SubjectList({
  exam,
  partId,
  subjects,
  snapshot,
}: {
  exam: Exam;
  partId?: string;
  subjects: { id: string; name: string; nameBn: string; previewAvailable: boolean; sectionCount: number; topics: number; mcqCount: number }[];
  snapshot: AccessSnapshot;
}) {
  if (subjects.length === 0) {
    return (
      <EmptyState
        title="No subjects configured for this part yet"
        description="The syllabus for this exam part has not been supplied. Add subjects in the configuration data and they will render here automatically."
        icon={<Layers className="h-7 w-7" />}
        action={
          <Link href="/contact" className="text-sm font-bold text-brand-700 underline">
            Ask support about this exam
          </Link>
        }
      />
    );
  }

  const packages = packagesForExam(exam.id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
          <ListChecks className="h-3.5 w-3.5" />
          {subjects.length} subjects{partId ? ` · ${partId}` : ""} · placeholder syllabus
        </p>
        <ConfigTag label="[CONFIG] real subject list pending" />
      </div>

      <div className="grid gap-3">
        {subjects.map((subject) => {
          const status: AccessStatus = snapshot.authenticated ? subjectStatus(snapshot, subject.id) : "none";
          const previewSections = previewSectionCount(subject.sectionCount);
          return (
            <article
              key={subject.id}
              className="lift surface-card flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                  style={{ backgroundColor: exam.accent }}
                >
                  <BookOpen className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-extrabold tracking-tight text-ink-950">{subject.name}</h3>
                    <span className="text-[13px] font-medium text-ink-400">{subject.nameBn}</span>
                    <StatusPill status={status} />
                  </div>
                  <p className="mt-1 text-[11.5px] text-ink-500">
                    {subject.sectionCount} content sections · {subject.topics} topics · {subject.mcqCount} MCQs ·{" "}
                    {subject.previewAvailable ? (
                      <span className="font-semibold text-jade-600">
                        free preview: first {previewSections} section{previewSections === 1 ? "" : "s"} (10%)
                      </span>
                    ) : (
                      <span className="font-semibold text-ink-400">no free preview configured</span>
                    )}
                  </p>
                  {status === "purchased" ? (
                    <p className="mt-1 text-[11px] font-semibold text-jade-700">
                      Purchased — full notes, MCQ sets and live classes are open in the Student Dashboard.
                    </p>
                  ) : status === "expired" ? (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">
                      Access expired — this subject is back to preview-only until you renew.
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 lg:items-end">
                <SubjectActions
                  subjectId={subject.id}
                  examId={exam.id}
                  previewAvailable={subject.previewAvailable}
                  status={status}
                />
                <p className="text-[10.5px] text-ink-400">
                  From {packages[0] ? `${packages[0].perSubjectPrice}` : "—"} per subject ·{" "}
                  {packages[0] ? `${packages[0].bundlePrice}` : "—"} all-subjects BA
                </p>
              </div>

              <Link
                href={`/preview/${subject.id}`}
                className="focus-ring hidden items-center text-ink-300 hover:text-brand-600 lg:flex"
                aria-label={`Open ${subject.name}`}
              >
                <ChevronRight className="h-5 w-5" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
