"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowRight, BookOpenCheck, Clock, Eye, Layers, ShieldCheck } from "lucide-react";
import { getExam, subjectsForExam, subjectsForPart } from "@/config/exams.config";
import { packagesForExam } from "@/config/packages.config";
import { featureFlags } from "@/config/site.config";
import { formatMoney } from "@/lib/catalog";
import { useSession } from "@/components/auth-context";
import { useParams } from "next/navigation";
import { Badge, Button, ConfigTag, Container, InfoNote, Section, SectionHeading, StatusPill } from "@/components/ui";
import { SubjectList } from "@/components/subject-list";
import { ExamPartTabs } from "@/components/exam-part-tabs";
import { PackageShowcase } from "@/components/package-showcase";

export default function ExamCategoryPage() {
  const params = useParams<{ examId: string }>();
  const examId = params?.examId ?? "";
  const [query, setQuery] = useState<{ part?: string; view?: string }>({});
  const { snapshot } = useSession();

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setQuery({ part: sp.get("part") ?? undefined, view: sp.get("view") ?? undefined });
  }, []);

  const exam = getExam(examId);
  if (!exam) notFound();

  const activePartId =
    exam.parts.find((p) => p.id === query.part)?.id ?? exam.parts[0]?.id ?? null;
  const visibleSubjects = activePartId && exam.parts.length > 1 ? subjectsForPart(activePartId) : subjectsForExam(exam.id);
  const packages = packagesForExam(exam.id);
  const showPackagesFirst = query.view === "packages";

  const previewCount = visibleSubjects.filter((s) => s.previewAvailable).length;
  const purchasedCount = visibleSubjects.filter((s) => snapshot.bySubject[s.id] === "purchased").length;
  const expiredCount = visibleSubjects.filter((s) => snapshot.bySubject[s.id] === "expired").length;

  const subjectBlock = (
    <Section id="subjects">
      <SectionHeading
        eyebrow="Subjects"
        title={`${exam.code} subject list`}
        description="Rendered entirely from configuration data. Real subject names and syllabus arrive later — nothing here is hardcoded into the page structure."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="jade">
              <Eye className="h-3 w-3" /> {previewCount} with free preview
            </Badge>
            {snapshot.authenticated ? (
              <>
                <Badge tone="brand">{purchasedCount} purchased</Badge>
                {expiredCount > 0 ? <Badge tone="rose">{expiredCount} expired</Badge> : null}
              </>
            ) : (
              <Badge tone="ink">Log in to see purchase status</Badge>
            )}
          </div>
        }
      />

      {exam.parts.length > 1 ? (
        <div className="mt-6">
          <Suspense fallback={<div className="skeleton h-11 w-72 rounded-xl" />}>
            <ExamPartTabs
              examId={exam.id}
              parts={exam.parts}
              activePartId={activePartId}
              view={query.view}
              counts={Object.fromEntries(exam.parts.map((p) => [p.id, subjectsForPart(p.id).length]))}
            />
          </Suspense>
          <p className="mt-2 text-[11.5px] text-ink-400">
            {exam.parts.find((p) => p.id === activePartId)?.note ?? "Select a part to filter its subjects."}
          </p>
        </div>
      ) : null}

      <div className="mt-6">
        <SubjectList exam={exam} partId={exam.parts.length > 1 ? activePartId ?? undefined : undefined} subjects={visibleSubjects} snapshot={snapshot} />
      </div>
    </Section>
  );

  const packageBlock = (
    <Section tone="muted" id="packages">
      <SectionHeading
        eyebrow="Package options"
        title={`Buy ${exam.code} per subject, as a BA bundle, or take the complete collection`}
        description={`Active model: ${featureFlags.packageModel}. Both patterns are built and switchable by one config flag.`}
        action={
          <Button href="/packages" variant="secondary" size="sm">
            All packages <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        }
      />
      <div className="mt-8">
        <PackageShowcase examId={exam.id} snapshot={snapshot} />
      </div>
    </Section>
  );

  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <Container className="relative py-12 sm:py-16">
          <nav className="flex items-center gap-1.5 text-[11.5px] text-brand-200/80" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/exams" className="hover:text-white">
              Exams
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">{exam.code}</span>
          </nav>

          <div className="mt-5 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-ink-950"
                  style={{ backgroundColor: exam.accent }}
                >
                  <BookOpenCheck className="h-3.5 w-3.5" /> {exam.meta.level}
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-brand-100">
                  {exam.nameBn}
                </span>
                <ConfigTag label="[CONFIG] placeholder syllabus" className="border-white/25 bg-white/10 text-brand-100" />
              </div>

              <h1 className="mt-4 text-[clamp(2rem,4.6vw,3.1rem)] font-black leading-[1.06] tracking-tight">
                {exam.name}
                <span className="mt-1 block text-[clamp(0.95rem,2vw,1.15rem)] font-bold text-brand-200">{exam.fullName}</span>
              </h1>
              <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-brand-100/85">{exam.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                <Button href="#subjects" variant="gold" size="md">
                  Browse subjects <ArrowRight className="h-4 w-4" />
                </Button>
                <Link
                  href="#packages"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Package options
                </Link>
                <Link
                  href={`/preview/${visibleSubjects.find((s) => s.previewAvailable)?.id ?? visibleSubjects[0]?.id ?? ""}`}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-brand-100 transition hover:text-white"
                >
                  <Eye className="h-4 w-4" /> Try a free preview
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-200">At a glance</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[
                  { value: `${visibleSubjects.length}`, label: "subjects" },
                  { value: `${previewCount}`, label: "free previews" },
                  { value: `${packages.length}`, label: "package types" },
                  { value: formatMoney(Math.min(...packages.map((p) => p.perSubjectPrice))), label: "from / subject" },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-white/10 px-3 py-2.5">
                    <p className="metric text-xl font-black text-white">{item.value}</p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-200/85">{item.label}</p>
                  </div>
                ))}
              </div>

              <ul className="mt-4 space-y-2 text-[12.5px] text-brand-100/85">
                <li className="flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-brand-200" /> {exam.meta.audience}
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-brand-200" /> Access {packages[0]?.accessDays ?? 0}–{Math.max(...packages.map((p) => p.accessDays))} days
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jade-200" />
                  <span>Preview stays free at {featureFlags.previewPercent}% of every subject</span>
                </li>
              </ul>

              {snapshot.authenticated ? (
                <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-100">Your access</p>
                  {snapshot.activePurchases.length > 0 ? (
                    <ul className="mt-2 space-y-1.5">
                      {snapshot.activePurchases.slice(0, 3).map((p) => (
                        <li key={p.label} className="text-[12px] text-white">
                          <span className="font-bold">{p.label}</span>
                          <span className="block text-[10.5px] text-brand-200">
                            {p.sublabel} · expires {new Date(p.expiresAt).toLocaleDateString("en-GB")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1.5 text-[12px] text-brand-100">
                      {snapshot.anyExpired
                        ? "Your access to this exam has expired — renew to reopen the full notes."
                        : "No purchase yet for this exam. Previews are open; packages are listed below."}
                    </p>
                  )}
                  <Link
                    href={snapshot.activePurchases.length > 0 ? "/dashboard" : "/checkout"}
                    className="focus-ring mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-amber-glow hover:underline"
                  >
                    {snapshot.activePurchases.length > 0 ? "Go to Dashboard" : "Go to cart"} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-3 text-[12px] text-brand-100">
                  Logged-out view: purchase status per subject is hidden.{" "}
                  <Link href="/login" className="font-bold text-white underline">
                    Log in
                  </Link>{" "}
                  to see Purchased / Expired states.
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {showPackagesFirst ? (
        <>
          {packageBlock}
          {subjectBlock}
        </>
      ) : (
        <>
          {subjectBlock}
          {packageBlock}
        </>
      )}

      <Section>
        <div className="surface-card grid gap-6 p-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Not sure what to buy?"
              title={`Start with a ${featureFlags.previewPercent}% preview, then pick a ${exam.code} package`}
              description="Read a subject's free preview, use your free searches to see the answer format, then choose per-subject, BA bundle, or the complete collection."
            />
            <div className="mt-5 flex flex-wrap gap-2">
              <Button href={`/preview/${visibleSubjects.find((s) => s.previewAvailable)?.id ?? visibleSubjects[0]?.id ?? ""}`} variant="primary">
                <Eye className="h-4 w-4" /> Open free preview
              </Button>
              <Button href="/search" variant="secondary">
                Try advanced search
              </Button>
              <Button href="/live-classes" variant="ghost">
                Live classes & quick solutions
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-ink-100 bg-ink-50 p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Package status snapshot</p>
            <ul className="mt-3 space-y-2">
              {packages.map((pkg) => (
                <li key={pkg.id} className="flex items-center gap-3">
                  <span className="min-w-0 flex-1 truncate text-[12.5px] font-bold text-ink-800">{pkg.title}</span>
                  <span className="metric text-[12.5px] font-black text-ink-900">{formatMoney(pkg.perSubjectPrice)}</span>
                  <span className="metric rounded-md bg-brand-50 px-1.5 py-0.5 text-[11px] font-black text-brand-700">
                    {pkg.bundleLabel} {formatMoney(pkg.bundlePrice)}
                  </span>
                  <StatusPill status={snapshot.byPackage[pkg.id] ?? "none"} />
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <InfoNote tone="brand">
                Purchase status is per subject and per package. Expired access returns the subject to preview-only state until you
                renew.
              </InfoNote>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
