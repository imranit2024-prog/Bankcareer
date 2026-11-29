"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Eye,
  FileSearch,
  Lock,
  MonitorPlay,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { exams, subjectsForExam, getSubject } from "@/config/exams.config";
import { features, howToStartSteps } from "@/config/content.config";
import { combinedCollection, noteTiers } from "@/config/packages.config";
import { featureFlags, site } from "@/config/site.config";
import { buildNoteDocument } from "@/lib/notes";
import { formatMoney } from "@/lib/catalog";
import { useSession } from "@/components/auth-context";
import { Badge, Button, ConfigTag, Container, Section, SectionHeading } from "@/components/ui";
import { SearchWidget } from "@/components/search-widget";
import { PackageShowcase } from "@/components/package-showcase";
import { McqDemo } from "@/components/mcq-demo";
import { ProgressPreview } from "@/components/progress-preview";
import { LiveClassesPreview, QuickSolutionPreview } from "@/components/live-support-preview";
import { Testimonials } from "@/components/testimonials";
import { FaqAccordion } from "@/components/faq-accordion";

const ICONS = {
  notes: BookOpenCheck,
  mcq: FileSearch,
  live: MonitorPlay,
  solution: Zap,
  search: Search,
} as const;

export default function HomePage() {
  const { snapshot, meter, user } = useSession();

  const demoDoc = buildNoteDocument("jaibb-p1-s1");
  const previewSections = demoDoc?.sections.filter((s) => s.isPreview).slice(0, 2) ?? [];
  const lockedSections = demoDoc?.sections.filter((s) => !s.isPreview).slice(0, 2) ?? [];

  return (
    <>
      {/* 1 — HERO + Advanced Search widget */}
      <section className="hero-mesh relative overflow-hidden">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <Container className="relative py-14 sm:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-100">
                <Sparkles className="h-3.5 w-3.5 text-amber-glow" />
                {exams.map((e) => e.code).join(" · ")} exam preparation
              </span>
              <h1 className="mt-5 text-[clamp(2.1rem,5.2vw,3.6rem)] font-black leading-[1.05] tracking-tight text-white">
                Find Answers. <span className="text-amber-glow">Learn Smarter.</span> Prepare Better.
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-brand-100/85">{site.heroSupport}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/exams" variant="gold" size="lg">
                  Explore Exams <ArrowRight className="h-4 w-4" />
                </Button>
                <Link
                  href={user ? (snapshot.activePurchases.length > 0 ? "/dashboard" : "/packages") : "/register"}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Start Preparation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { value: `${featureFlags.previewPercent}%`, label: "free preview" },
                  { value: `${featureFlags.freeSearchLimit}`, label: "free searches" },
                  { value: `${noteTiers.length}`, label: "note tiers" },
                  { value: `${exams.length}`, label: "exam categories" },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/12 bg-white/6 px-3 py-2.5 backdrop-blur">
                    <p className="metric text-2xl font-black text-white">{item.value}</p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-200/85">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] text-brand-100/70">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-jade-200" /> Watermarked previews
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-brand-200" /> No copy / download / print
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-jade-200" /> Learn · Practice · Support
                </span>
              </div>
            </div>

            <div className="rise lg:sticky lg:top-24">
              <div className="mb-2 flex items-center justify-between gap-2 px-1">
                <p className="inline-flex items-center gap-2 rounded-full bg-amber-glow px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.12em] text-ink-950">
                  <Search className="h-3.5 w-3.5" />
                  {meter.exhausted
                    ? `${meter.limit} free searches used`
                    : `${featureFlags.freeSearchLimit} Free Searches Available`}
                </p>
                <span className="text-[10.5px] font-semibold text-brand-100/70">
                  {meter.remaining}/{meter.limit} remaining · per {featureFlags.freeSearchScope}
                </span>
              </div>
              <SearchWidget variant="hero" />
              <p className="mt-2 px-1 text-[10.5px] leading-relaxed text-brand-100/60">
                Teaser of the advanced search. Unlimited search across the full question bank is included with any purchase and
                runs inside the Student Dashboard.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 2 — Choose Your Exam */}
      <Section id="exams">
        <SectionHeading
          eyebrow="Choose your exam"
          title="Three exam categories. One preparation companion."
          description="Every category lists its subjects, free previews and package options. DIB is delivered as two selectable parts inside one template."
          action={
            <Button href="/exams" variant="secondary" size="md">
              All exams <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {exams.map((exam) => {
            const subjectCount = subjectsForExam(exam.id).length;
            const previews = subjectsForExam(exam.id).filter((s) => s.previewAvailable).length;
            return (
              <Link
                key={exam.id}
                href={`/exams/${exam.id}`}
                className="lift surface-card group flex flex-col overflow-hidden"
              >
                <div className="h-1.5 w-full" style={{ backgroundColor: exam.accent }} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-2xl font-black tracking-tight text-ink-950">{exam.name}</p>
                      <p className="text-[13px] font-medium text-ink-400">{exam.nameBn}</p>
                    </div>
                    <span
                      className="grid h-11 w-11 place-items-center rounded-xl text-white transition group-hover:scale-105"
                      style={{ backgroundColor: exam.accent }}
                    >
                      <BookOpenCheck className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="mt-3 text-[12.5px] font-bold uppercase tracking-[0.1em] text-ink-400">{exam.fullName}</p>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-600">{exam.shortDescription}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Badge tone="brand">{subjectCount} subjects</Badge>
                    <Badge tone="jade">
                      <Eye className="h-3 w-3" /> {previews} free previews
                    </Badge>
                    {exam.parts.length > 1 ? <Badge tone="amber">{exam.parts.length} parts</Badge> : null}
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-700 group-hover:text-brand-800">
                    Open {exam.code} category <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 3 — How BPEDIA Helps You Prepare */}
      <Section tone="muted" id="features">
        <SectionHeading
          eyebrow="Learn · Practice · Support"
          title="How BPEDIA helps you prepare"
          description="Five capabilities, one workflow: read the notes, test yourself, get unstuck fast."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = ICONS[feature.icon] ?? Sparkles;
            return (
              <article key={feature.id} className="lift surface-card flex flex-col p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-right">
                    <span className="metric block text-xl font-black text-ink-900">{feature.stat}</span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-ink-400">
                      {feature.statLabel}
                    </span>
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] font-extrabold text-ink-950">{feature.title}</h3>
                <p className="text-[12.5px] font-medium text-ink-400">{feature.titleBn}</p>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-600">{feature.description}</p>
              </article>
            );
          })}
          <article className="flex flex-col justify-between rounded-[18px] border border-dashed border-brand-200 bg-brand-50/60 p-5">
            <div>
              <ConfigTag label="[CONFIG] placeholder stats" />
              <p className="mt-3 text-[13px] leading-relaxed text-brand-900">
                Numbers shown here (section counts, MCQ volumes, response times) are placeholders until the client confirms the
                real syllabus and service levels.
              </p>
            </div>
            <Link
              href="/about"
              className="focus-ring mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-700 hover:text-brand-800"
            >
              How the platform works <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </Section>

      {/* 4 — Explore Complete Notes Collection (package showcase) */}
      <Section id="packages">
        <SectionHeading
          eyebrow="Explore the complete notes collection"
          title="Two package models, one config flag"
          description="Model A sells the three note tiers as one combined bundle. Model B sells per subject with an all-subjects “BA” bundle. Both render until the client confirms the final model."
          action={
            <Button href="/packages" variant="primary">
              Notes Collection <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="mt-8">
          <PackageShowcase examId="jaibb" snapshot={snapshot} />
        </div>
      </Section>

      {/* 5 — Try Before You Purchase (10% preview then locked) */}
      <Section tone="muted" id="trial">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Try before you purchase"
              title="Read the first 10% free. Then the premium content locks."
              description={`The free preview is measured in ${featureFlags.previewUnit} — not raw pages. Below the cutoff you get a clear unlock path, never a silent dead end.`}
            />
            <ul className="mt-6 space-y-3">
              {[
                `A progress indicator shows “Free preview — ${featureFlags.previewPercent}%” while you read.`,
                `${demoDoc ? `${demoDoc.previewSections} of ${demoDoc.totalSections}` : "the first few"} content sections stay open for logged-out visitors and logged-in non-purchasers alike.`,
                "A watermark overlay marks preview text, and no copy, download or print control is offered.",
                "The locked banner routes straight to Purchase with the collection pre-selected.",
              ].map((line) => (
                <li key={line} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-jade-500" />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button href={`/preview/${demoDoc?.subjectId ?? "jaibb-p1-s1"}`} variant="primary" size="lg">
                <Eye className="h-4 w-4" /> Open the free preview
              </Button>
              <Button href="/packages" variant="secondary" size="lg">
                Purchase {formatMoney(combinedCollection.price)} <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="surface-card overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-ink-100 bg-white px-4 py-3">
              <p className="text-[12.5px] font-extrabold text-ink-900">
                {demoDoc?.subjectName ?? "Subject 1"} <span className="font-medium text-ink-400">· {demoDoc?.subjectNameBn}</span>
              </p>
              <Badge tone="brand">
                Free preview — {featureFlags.previewPercent}%
              </Badge>
            </div>
            <div className="h-1.5 w-full bg-ink-100">
              <div className="h-full bg-brand-600" style={{ width: `${featureFlags.previewPercent}%` }} />
            </div>

            <div className="preview-surface protected-content relative space-y-3 p-4">
              <div className="watermark-layer" aria-hidden="true">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="watermark-text" style={{ top: `${i * 130 + 30}px`, left: `${(i % 2) * 90 - 30}px` }}>
                    {demoDoc?.watermark ?? "BPEDIA preview"}
                  </span>
                ))}
              </div>
              {previewSections.map((section) => (
                <div key={section.id} className="relative z-10 rounded-xl border border-ink-100 bg-white p-3.5">
                  <p className="text-[12.5px] font-extrabold text-ink-900">{section.title}</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-600">{section.paragraphs[0]}</p>
                </div>
              ))}

              <div className="relative z-10 rounded-xl border border-brand-200 bg-brand-50 p-4 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-900 px-3 py-1 text-[10.5px] font-black uppercase tracking-[0.14em] text-white">
                  <Lock className="h-3 w-3" /> Premium content locked
                </span>
                <p className="mt-2 text-[12.5px] font-bold text-ink-900">
                  {demoDoc ? demoDoc.totalSections - demoDoc.previewSections : 0} more content sections in this subject
                </p>
                <div className="mt-2 space-y-2">
                  {lockedSections.map((section) => (
                    <p key={section.id} className="select-none rounded-lg bg-white/70 px-3 py-2 text-[11.5px] text-ink-300 blur-[3px]">
                      {section.title} — {section.paragraphs[0]}
                    </p>
                  ))}
                </div>
                <Link
                  href={`/packages/${combinedCollection.id}`}
                  className="focus-ring mt-3 inline-flex items-center gap-2 rounded-xl bg-amber-glow px-4 py-2.5 text-[12.5px] font-black text-ink-950 transition hover:brightness-105"
                >
                  Unlock Complete Notes → Purchase Complete Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6 — Test Your Preparation (static MCQ demo) */}
      <Section id="mcq-demo">
        <SectionHeading
          eyebrow="Test your preparation"
          title="See how an MCQ attempt and its improvement report feel"
          description="A static demo of the practice flow — question, instant explanation, then a sample result screen. Illustrative numbers only; real test-taking lives in the Student Dashboard."
        />
        <div className="mt-8">
          <McqDemo />
        </div>
      </Section>

      {/* 7 — Track Your Progress (static dashboard illustration) */}
      <Section tone="muted" id="progress">
        <SectionHeading
          eyebrow="Track your progress"
          title="A preview of the Dashboard progress report"
          description="This is a screenshot-style illustration, not a live widget. Preparation tracking, learning history and real progress reports are Student Dashboard features and are out of scope for the Public Website."
        />
        <div className="mt-8">
          <ProgressPreview />
        </div>
      </Section>

      {/* 8 — Live Classes & Quick Solutions */}
      <Section id="live-support">
        <SectionHeading
          eyebrow="Support pillar"
          title="Live classes & quick solutions"
          description="Sample cards that demonstrate the experience. For a visitor who has not purchased, every join / view-full action routes to Register or Purchase — never to a real class link or solution database."
          action={
            <Button href="/live-classes" variant="secondary">
              Preview page <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
        <div className="mt-8">
          <LiveClassesPreview />
        </div>
        <div className="mt-6">
          <QuickSolutionPreview />
        </div>
      </Section>

      {/* 9 — How to Get Started */}
      <Section tone="dark" id="how-to-start">
        <SectionHeading
          invert
          eyebrow="How to get started"
          title="Six steps from browsing to improving"
          description="Explore → Trial → Purchase → Learn → Practice → Improve. The handoff into the Student Dashboard happens right after payment."
        />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {howToStartSteps.map((step, index) => (
            <li key={step.id} className="relative rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="metric grid h-9 w-9 place-items-center rounded-xl bg-amber-glow text-[13px] font-black text-ink-950">
                  {index + 1}
                </span>
                <p className="text-[15px] font-extrabold text-white">{step.title}</p>
              </div>
              <p className="mt-2.5 text-[13px] leading-relaxed text-brand-100/80">{step.description}</p>
              {index === 2 ? (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-brand-100">
                  <ShieldCheck className="h-3 w-3" /> Handoff point → Dashboard
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </Section>

      {/* 10 — Testimonials & FAQ */}
      <Section id="testimonials">
        <SectionHeading
          eyebrow="Testimonials & FAQ"
          title="What candidates say, and what they ask before buying"
          description="Sample testimonials and placeholder FAQ copy — both are configuration data, replaceable without touching page structure."
        />
        <div className="mt-8">
          <Testimonials />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <FaqAccordion limit={6} />
          <aside className="surface-card h-fit p-5">
            <p className="text-[13px] font-extrabold text-ink-900">Still deciding?</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">
              Read a free preview, use your {featureFlags.freeSearchLimit} free searches, then compare the two package models side
              by side. Nothing is charged until you complete checkout.
            </p>
            <div className="mt-4 grid gap-2">
              <Button href={`/preview/${getSubject("jaibb-p1-s1")?.id ?? "jaibb-p1-s1"}`} variant="primary" size="sm">
                Read the free preview
              </Button>
              <Button href="/search" variant="secondary" size="sm">
                Try advanced search
              </Button>
              <Button href="/faq" variant="ghost" size="sm">
                All FAQs <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </aside>
        </div>
      </Section>

      {/* 11 — Final Purchase CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950 py-16 text-white">
        <div className="grid-lines absolute inset-0 opacity-50" />
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 className="text-[clamp(1.7rem,4vw,2.6rem)] font-black leading-tight tracking-tight">
                Start with the free preview. Finish with the complete collection.
              </h2>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-brand-100/85">
                {combinedCollection.title} — {noteTiers.map((t) => `${t.name} (${t.durationDays} days)`).join(", ")}. One purchase,
                every published subject across {exams.map((e) => e.code).join(", ")}.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/packages/${combinedCollection.id}`}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-amber-glow px-6 py-3.5 text-[15px] font-black text-ink-950 transition hover:brightness-105"
                >
                  Purchase {formatMoney(combinedCollection.price)} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/packages"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-white/20"
                >
                  Compare per-subject packages
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-200">What you unlock</p>
              <ul className="mt-3 space-y-2">
                {combinedCollection.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-2 text-[13px] leading-snug text-brand-50">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-jade-200" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-end justify-between border-t border-white/15 pt-4">
                <div>
                  <p className="metric text-3xl font-black text-white">{formatMoney(combinedCollection.price)}</p>
                  <p className="metric text-[12px] text-brand-200 line-through">
                    {formatMoney(combinedCollection.compareAtPrice)}
                  </p>
                </div>
                <p className="text-right text-[11px] text-brand-100/80">
                  up to {combinedCollection.accessDays}-day access
                  <br />
                  unlock mode: {featureFlags.collectionUnlockMode}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
