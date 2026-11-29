"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpenCheck, Check, Clock, Eye, Layers, ShieldCheck } from "lucide-react";
import { combinedCollection, describePackage, getPackageType, getTier, noteTiers } from "@/config/packages.config";
import { exams, getSubject, subjectsForExam } from "@/config/exams.config";
import { featureFlags } from "@/config/site.config";
import { formatMoney } from "@/lib/catalog";
import { buildNoteDocument, previewSectionCount } from "@/lib/notes";
import { packageCoverage } from "@/lib/demo-access";
import { useSession } from "@/components/auth-context";
import { useParams } from "next/navigation";
import { Badge, Button, ConfigTag, Container, InfoNote, Section, SectionHeading, StatusPill } from "@/components/ui";
import { PurchaseCta } from "@/components/purchase-cta";
import { FaqAccordion } from "@/components/faq-accordion";

export default function PackageDetailsPage() {
  const params = useParams<{ packageId: string }>();
  const packageId = params?.packageId ?? "";
  const { snapshot } = useSession();
  const described = describePackage(packageId);
  if (!described) notFound();

  const isCollection = described.kind === "collection";
  const pkg = isCollection ? null : getPackageType(packageId);
  if (!isCollection && !pkg) notFound();

  const price = isCollection ? combinedCollection.price : (pkg?.bundlePrice ?? 0);
  const perSubject = pkg?.perSubjectPrice ?? 0;
  const lineIds = isCollection ? [`col:${combinedCollection.id}`] : [`pkg:${packageId}:ba`];
  const status = isCollection ? snapshot.collection : packageCoverage(snapshot, packageId).status;
  const coverage = pkg ? packageCoverage(snapshot, pkg.id) : null;

  const coveredSubjects = isCollection
    ? exams.flatMap((exam) => subjectsForExam(exam.id).map((s) => ({ exam, subject: s })))
    : exams
        .filter((e) => e.id === pkg?.examId)
        .flatMap((exam) => subjectsForExam(exam.id).map((s) => ({ exam, subject: s })));

  const groupedByExam = exams
    .map((exam) => ({ exam, subjects: coveredSubjects.filter((c) => c.exam.id === exam.id).map((c) => c.subject) }))
    .filter((g) => g.subjects.length > 0);

  const firstSubjectId = pkg?.subjectIds[0] ?? null;
  const sampleSubjectId = coveredSubjects[0]?.subject.id ?? "jaibb-p1-s1";
  const sampleDoc = buildNoteDocument(sampleSubjectId);
  const sampleSection = sampleDoc?.sections[0];

  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <Container className="relative py-12">
          <nav className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-brand-200/80" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/packages" className="hover:text-white">
              Notes Collection
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">{described.title}</span>
          </nav>

          <div className="mt-5 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="light">
                  <Layers className="h-3 w-3" /> {isCollection ? "Model A · Combined bundle" : "Model B · Per-subject + BA bundle"}
                </Badge>
                <span className="rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold text-white">
                  {isCollection ? "All exams" : pkg?.examCode}
                </span>
                <StatusPill status={status} />
              </div>

              <h1 className="mt-4 text-[clamp(1.9rem,4.4vw,2.9rem)] font-black leading-[1.08] tracking-tight">
                {described.title}
              </h1>
              <p className="mt-2 text-[14px] font-semibold text-brand-200">{described.subtitle}</p>
              <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-brand-100/85">
                {isCollection ? combinedCollection.intro : pkg?.summary}
              </p>
              <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-brand-100/70">
                {isCollection ? combinedCollection.description : `${pkg?.title} covers ${pkg?.subjectIds.length} placeholder subjects across ${pkg?.groupedSubjects.map((g) => g.partName).join(" and ")}. Access lasts ${pkg?.accessDays} days from a successful payment.`}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <PurchaseCta
                  lineIds={lineIds}
                  price={price}
                  label={status === "expired" ? "Renew access" : "Purchase"}
                  variant="gold"
                />
                {!isCollection && pkg && firstSubjectId ? (
                  <PurchaseCta
                    lineIds={[`pkg:${pkg.id}:subj:${firstSubjectId}`]}
                    price={perSubject}
                    label={`Buy ${getSubject(firstSubjectId)?.name ?? "1 subject"} only`}
                    size="md"
                    variant="primary"
                  />
                ) : null}
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-200">Price & access</p>
              <div className="mt-3 flex items-end gap-3">
                <p className="metric text-4xl font-black text-white">{formatMoney(price)}</p>
                {isCollection ? (
                  <p className="metric pb-1 text-[13px] text-brand-200 line-through">
                    {formatMoney(combinedCollection.compareAtPrice)}
                  </p>
                ) : (
                  <p className="pb-1 text-[12px] text-brand-100">
                    all subjects ({pkg?.bundleLabel}) · <span className="metric font-bold">{formatMoney(perSubject)}</span> per subject
                  </p>
                )}
              </div>

              <ul className="mt-4 space-y-2 text-[12.5px] text-brand-100/85">
                <li className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-brand-200" />
                  {isCollection
                    ? `Tiers: ${noteTiers.map((t) => `${t.name} ${t.durationDays}d`).join(" · ")}`
                    : `${pkg?.accessDays}-day access from purchase`}
                </li>
                <li className="flex items-center gap-2">
                  <BookOpenCheck className="h-3.5 w-3.5 text-brand-200" />
                  {coveredSubjects.length} subjects covered
                </li>
                <li className="flex items-center gap-2">
                  <Eye className="h-3.5 w-3.5 text-brand-200" />
                  Free preview: {featureFlags.previewPercent}% of each subject ({featureFlags.previewUnit})
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-jade-200" />
                  Unlock mode: {featureFlags.collectionUnlockMode}
                </li>
              </ul>

              {coverage ? (
                <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-100">Your coverage</p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-jade-400"
                      style={{ width: `${coverage.total ? (coverage.covered / coverage.total) * 100 : 0}%` }}
                    />
                  </div>
                  <p className="metric mt-1.5 text-[12px] font-bold text-white">
                    {coverage.covered}/{coverage.total} subjects unlocked
                  </p>
                </div>
              ) : null}

              <ConfigTag label="[CONFIG] placeholder prices" className="mt-4 border-white/25 bg-white/10 text-brand-100" />
            </div>
          </div>
        </Container>
      </section>

      <Section id="included">
        <SectionHeading
          eyebrow="What's included"
          title={isCollection ? "Three note tiers, one purchase" : `${pkg?.title} contents`}
          description={
            isCollection
              ? "Each tier below shows its own duration, description and benefits. Names are working titles pending final branding."
              : "Every subject is individually selectable; the BA price covers all of them in one payment."
          }
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {isCollection
            ? noteTiers.map((tier) => (
                <article key={tier.id} className="lift surface-card flex flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[15px] font-extrabold text-ink-950">{tier.name}</h3>
                      <p className="text-[12px] font-medium text-ink-400">{tier.nameBn}</p>
                    </div>
                    <span className="metric inline-flex items-center gap-1 rounded-xl bg-brand-900 px-2.5 py-1.5 text-[12px] font-black text-white">
                      <Clock className="h-3.5 w-3.5" /> {tier.durationDays}d
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-[12.5px] leading-relaxed text-ink-600">{tier.description}</p>
                  <ul className="mt-3 space-y-1.5">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-1.5 text-[12px] leading-snug text-ink-600">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-jade-500" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-lg bg-brand-50 px-2.5 py-1.5 text-[11px] font-semibold text-brand-700">
                    {tier.bestFor}
                  </p>
                  <ConfigTag label="working title" className="mt-3" />
                </article>
              ))
            : (pkg?.includes ?? []).map((item) => (
                <article key={item} className="lift surface-card flex items-start gap-3 p-5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-jade-50 text-jade-600">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[14px] font-extrabold text-ink-950">{item}</h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600">
                      Included with both the per-subject price ({formatMoney(perSubject)}) and the {pkg?.bundleLabel} bundle (
                      {formatMoney(price)}).
                    </p>
                  </div>
                </article>
              ))}
        </div>
      </Section>

      <Section tone="muted" id="subjects-covered">
        <SectionHeading
          eyebrow="Subjects covered"
          title="Grouped by exam"
          description="Placeholder subject names until the client supplies the real syllabus. Every row links to its free preview when one is configured."
          action={<ConfigTag label="[CONFIG] subject data pending" />}
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {groupedByExam.map((group) => (
            <div key={group.exam.id} className="surface-card overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-ink-100 px-5 py-3">
                <div>
                  <p className="text-[14px] font-extrabold text-ink-950">
                    {group.exam.name} <span className="text-[12px] font-medium text-ink-400">{group.exam.nameBn}</span>
                  </p>
                  <p className="text-[11px] text-ink-500">{group.exam.fullName}</p>
                </div>
                <Badge tone="brand">{group.subjects.length} subjects</Badge>
              </div>
              <ul className="divide-y divide-ink-100">
                {group.subjects.map((subject) => (
                  <li key={subject.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-bold text-ink-900">{subject.name}</span>
                      <span className="block text-[11.5px] text-ink-500">
                        {subject.nameBn} · {subject.sectionCount} sections · preview {previewSectionCount(subject.sectionCount)}{" "}
                        sections
                      </span>
                    </span>
                    <StatusPill status={snapshot.bySubject[subject.id] ?? "none"} />
                    {subject.previewAvailable ? (
                      <Link
                        href={`/preview/${subject.id}`}
                        className="focus-ring inline-flex items-center gap-1 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11.5px] font-bold text-ink-700 hover:border-brand-300 hover:text-brand-700"
                      >
                        <Eye className="h-3 w-3" /> Preview
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
              <div className="border-t border-ink-100 bg-ink-50 px-5 py-3">
                <Link
                  href={`/exams/${group.exam.id}`}
                  className="focus-ring inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700 hover:text-brand-800"
                >
                  Open {group.exam.code} category <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="sample">
        <SectionHeading
          eyebrow="Sample content preview"
          title="What a content section looks like"
          description={`The first ${featureFlags.previewPercent}% of every subject stays free. This is section 1 of ${sampleDoc?.subjectName ?? "a sample subject"} — watermarked and protected exactly as the real preview is.`}
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="preview-surface protected-content surface-card relative overflow-hidden p-5">
            <div className="watermark-layer" aria-hidden="true">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="watermark-text" style={{ top: `${i * 120 + 24}px`, left: `${(i % 2) * 80 - 20}px` }}>
                  {sampleDoc?.watermark ?? "BPEDIA preview"}
                </span>
              ))}
            </div>
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="metric rounded-lg bg-brand-900 px-2 py-1 text-[11px] font-black text-white">01</span>
                <h3 className="text-[15px] font-extrabold text-ink-900">{sampleSection?.title}</h3>
                <Badge tone="jade">Free preview</Badge>
              </div>
              <div className="mt-3 space-y-2.5">
                {(sampleSection?.paragraphs ?? []).map((para, i) => (
                  <p key={i} className="text-[13px] leading-relaxed text-ink-700">
                    {para}
                  </p>
                ))}
              </div>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-3">
                {(sampleSection?.keyPoints ?? []).map((point) => (
                  <li key={point} className="rounded-lg bg-ink-50 px-2.5 py-2 text-[11.5px] leading-snug text-ink-600">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="surface-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Learning benefits</p>
              <ul className="mt-3 space-y-2">
                {(isCollection ? combinedCollection.benefits : (pkg?.includes ?? [])).map((benefit) => (
                  <li key={benefit} className="flex gap-2 text-[12.5px] leading-snug text-ink-700">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jade-500" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Access conditions</p>
              <ul className="mt-3 space-y-2">
                {(isCollection
                  ? combinedCollection.accessConditions
                  : [
                      `${pkg?.accessDays}-day access starting at successful payment.`,
                      `Per-subject price ${formatMoney(perSubject)}; ${pkg?.bundleLabel} all-subjects price ${formatMoney(price)}.`,
                      "Preview content stays free and watermarked before and after purchase.",
                      "Copy, download and print affordances are disabled on note content.",
                      "Expired access returns to preview-only state; renew any time.",
                    ]
                ).map((line) => (
                  <li key={line} className="flex gap-2 text-[12.5px] leading-snug text-ink-700">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <InfoNote tone="brand">
                  Purchase routes to Checkout with this package pre-selected. Payment runs a simulated gateway until real
                  credentials are provided.
                </InfoNote>
              </div>
            </div>
            <PurchaseCta lineIds={lineIds} price={price} label="Purchase now" />
          </div>
        </div>
      </Section>

      <Section tone="muted" id="package-faq">
        <SectionHeading eyebrow="FAQ" title="Package FAQ" description="Shared with the Home page — one configuration source." />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <FaqAccordion groups={isCollection ? ["packages", "payment"] : ["packages", "preview"]} />
          <aside className="surface-card h-fit p-5">
            <p className="text-[13px] font-extrabold text-ink-900">Other options</p>
            <ul className="mt-3 space-y-2">
              {isCollection
                ? exams.map((exam) => (
                    <li key={exam.id}>
                      <Link href={`/exams/${exam.id}?view=packages`} className="text-[12.5px] font-semibold text-brand-700 hover:underline">
                        {exam.code} per-subject packages →
                      </Link>
                    </li>
                  ))
                : exams
                    .filter((e) => e.id !== pkg?.examId)
                    .map((exam) => (
                      <li key={exam.id}>
                        <Link href={`/exams/${exam.id}?view=packages`} className="text-[12.5px] font-semibold text-brand-700 hover:underline">
                          {exam.code} packages →
                        </Link>
                      </li>
                    ))}
            </ul>
            <Button href="/packages" variant="secondary" size="sm" className="mt-4 w-full">
              All packages <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </aside>
        </div>
      </Section>
    </>
  );
}
