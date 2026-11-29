"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Eye, Lock, ShieldCheck } from "lucide-react";
import { getExam, getSubject, subjectsForExam } from "@/config/exams.config";
import { packagesForExam } from "@/config/packages.config";
import { featureFlags } from "@/config/site.config";
import { buildNoteDocument } from "@/lib/notes";
import { formatMoney } from "@/lib/catalog";
import { useSession } from "@/components/auth-context";
import { useParams } from "next/navigation";
import { Badge, Button, ConfigTag, Container, InfoNote, StatusPill } from "@/components/ui";
import { NotePreview } from "@/components/note-preview";

export default function PreviewPage() {
  const params = useParams<{ subjectId: string }>();
  const subjectId = params?.subjectId ?? "";
  const { snapshot, user } = useSession();
  const subject = getSubject(subjectId);
  const exam = subject ? getExam(subject.examId) : null;
  const doc = subject ? buildNoteDocument(subject.id) : null;
  if (!subject || !exam || !doc) notFound();

  const status = snapshot.bySubject[subject.id] ?? "none";
  const siblings = subjectsForExam(exam.id).filter((s) => s.id !== subject.id);
  const packages = packagesForExam(exam.id);

  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <Container className="py-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-700">
              Home
            </Link>
            <span>/</span>
            <Link href={`/exams/${exam.id}`} className="hover:text-brand-700">
              {exam.code}
            </Link>
            <span>/</span>
            <Link href="/preview/jaibb-p1-s1" className="hover:text-brand-700">
              Free trial
            </Link>
            <span>/</span>
            <span className="font-semibold text-ink-700">{subject.name}</span>
          </nav>

          <div className="mt-4 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="jade">
                  <Eye className="h-3 w-3" /> Free trial / content preview
                </Badge>
                <Badge tone="brand">
                  {doc.previewPercent}% · {doc.previewUnit}
                </Badge>
                <StatusPill status={status} />
                {!user ? <Badge tone="ink">Logged-out visitor preview</Badge> : null}
              </div>
              <h1 className="mt-3 text-[clamp(1.6rem,3.6vw,2.4rem)] font-black leading-tight tracking-tight text-ink-950">
                {subject.name} <span className="text-[15px] font-semibold text-ink-400">{subject.nameBn}</span>
              </h1>
              <p className="mt-2 text-[13.5px] text-ink-600">
                {exam.name} · {exam.fullName} · {subject.sectionCount} content sections ·{" "}
                {doc.previewSections} section{doc.previewSections === 1 ? "" : "s"} free
              </p>
              <div className="mt-4">
                <InfoNote tone="brand">
                  <ShieldCheck className="mr-1 inline h-3.5 w-3.5" />
                  This preview is available to logged-out visitors and to logged-in students who have not purchased (or whose
                  access has expired). The text is watermarked and no copy, download or print control is offered.
                </InfoNote>
              </div>
            </div>

            <aside className="surface-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Unlock the full subject</p>
              <p className="metric mt-2 text-3xl font-black text-brand-700">
                {packages[0] ? formatMoney(packages[0].perSubjectPrice) : "—"}
              </p>
              <p className="text-[11.5px] text-ink-500">
                {packages[0] ? `${exam.code} ${packages[0].title}` : "Package"} · per subject ·{" "}
                {packages[0]?.accessDays ?? 0}-day access
              </p>
              <div className="mt-3 rounded-xl bg-ink-50 px-3 py-2.5">
                <p className="text-[11.5px] font-bold text-ink-700">
                  Or take everything: {formatMoney(packages[0]?.bundlePrice ?? 0)} {packages[0]?.bundleLabel ?? "BA"} bundle
                </p>
                <p className="mt-0.5 text-[11px] text-ink-500">All {packages[0]?.subjectIds.length ?? 0} subjects of {exam.code}</p>
              </div>
              <div className="mt-4 grid gap-2">
                <Button href={`/exams/${exam.id}?view=packages`} variant="primary" size="sm">
                  See {exam.code} packages <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Button href="/packages" variant="secondary" size="sm">
                  Complete Notes Collection
                </Button>
                {status === "purchased" ? (
                  <Button href="/dashboard" variant="gold" size="sm">
                    Go to Dashboard
                  </Button>
                ) : null}
              </div>
              <ConfigTag label="[CONFIG] placeholder note content" className="mt-3" />
            </aside>
          </div>
        </Container>
      </section>

      <Container className="py-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_290px] lg:items-start">
          <NotePreview doc={doc} status={status} />

          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="surface-card p-4">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                <BookOpen className="h-3.5 w-3.5 text-brand-500" /> More subjects in {exam.code}
              </p>
              <ul className="mt-3 space-y-1.5">
                {siblings.slice(0, 8).map((sibling) => (
                  <li key={sibling.id}>
                    <Link
                      href={`/preview/${sibling.id}`}
                      className="focus-ring flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12.5px] font-semibold text-ink-700 transition hover:bg-brand-50 hover:text-brand-700"
                    >
                      <span className="min-w-0 flex-1 truncate">
                        {sibling.name} <span className="font-normal text-ink-400">{sibling.nameBn}</span>
                      </span>
                      {sibling.previewAvailable ? (
                        <span className="shrink-0 rounded bg-jade-50 px-1.5 py-0.5 text-[9.5px] font-black uppercase text-jade-700">
                          preview
                        </span>
                      ) : (
                        <Lock className="h-3 w-3 shrink-0 text-ink-300" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/exams/${exam.id}`}
                className="focus-ring mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-brand-700 hover:underline"
              >
                All {exam.code} subjects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="surface-card p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Preview rules</p>
              <ul className="mt-2.5 space-y-2 text-[12px] leading-snug text-ink-600">
                {[
                  `Free portion: ${doc.previewPercent}% measured in ${doc.previewUnit} (${doc.previewSections} of ${doc.totalSections} sections).`,
                  "Watermark overlay is applied to all preview text.",
                  "Copy, download and print controls are intentionally absent.",
                  "Available to logged-out visitors and logged-in students without an active purchase.",
                  "After purchase the same page shows the full unlocked subject and hands off to the Dashboard.",
                ].map((line) => (
                  <li key={line} className="flex gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-[12px] font-extrabold text-amber-900">After the cutoff</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-amber-800">
                You will see a “Premium Content Locked” banner with an “Unlock Complete Notes → Purchase Complete Collection”
                call to action. Nothing is silently truncated.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
