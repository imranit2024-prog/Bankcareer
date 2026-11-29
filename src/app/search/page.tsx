"use client";

import Link from "next/link";
import { ArrowRight, Filter, Lock, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { FILTER_ORDER, TAXONOMY, questionBank } from "@/config/search.config";
import { featureFlags } from "@/config/site.config";
import { combinedCollection } from "@/config/packages.config";
import { formatMoney } from "@/lib/catalog";
import { useSession } from "@/components/auth-context";
import { Badge, Button, ConfigTag, Container, InfoNote, Section, SectionHeading } from "@/components/ui";
import { SearchWidget } from "@/components/search-widget";

export default function SearchPage() {
  const { meter, user } = useSession();

  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <Container className="relative py-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-100">
                <Sparkles className="h-3.5 w-3.5 text-amber-glow" /> Search teaser · Public Website
              </span>
              <h1 className="mt-4 text-[clamp(1.9rem,4.4vw,2.9rem)] font-black leading-[1.08] tracking-tight">
                Advanced Question Search
              </h1>
              <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-brand-100/85">
                Two modes: <strong className="text-white">Open Search</strong> for free-text keywords, and{" "}
                <strong className="text-white">Category Search</strong> with cascading filters that drill from Level down to
                Question No. Every result returns the question, the answer, a detailed explanation, subject/category tags and
                module/exam info — with Previous / Next navigation.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Badge tone={meter.exhausted ? "amber" : "light"}>
                  {meter.exhausted
                    ? `Free searches used · ${meter.used}/${meter.limit}`
                    : `${meter.remaining} of ${meter.limit} free searches left`}
                </Badge>
                <Badge tone="light">Counted per {featureFlags.freeSearchScope}</Badge>
                <Badge tone="light">{questionBank.length} sample questions in the teaser bank</Badge>
                <ConfigTag label="[CONFIG] limit & scope" className="border-white/25 bg-white/10 text-brand-100" />
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-200">The filter chain</p>
              <ol className="mt-3 space-y-1.5">
                {FILTER_ORDER.map((field, i) => (
                  <li key={field.key} className="flex items-center gap-2 text-[12.5px] text-brand-50">
                    <span className="metric grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white/12 text-[10.5px] font-black">
                      {i + 1}
                    </span>
                    <span className="font-bold">{field.label}</span>
                    <span className="truncate text-brand-200/80">· {TAXONOMY[field.key]?.length ?? 0} options</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[11.5px] leading-relaxed text-brand-100/75">
                Each dropdown only lists options that are valid for the selection before it, so candidates never hit an impossible
                combination.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div>
            <SearchWidget variant="page" autoFocus />
          </div>

          <aside className="space-y-4">
            <div className="surface-card p-5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                <Search className="h-3.5 w-3.5 text-brand-500" /> Open Search
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink-600">
                Free-text keyword lookup across question, answer, explanation and tags. Try “classification”, a subject name, or a
                question number such as “Q-11”.
              </p>
            </div>

            <div className="surface-card p-5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                <SlidersHorizontal className="h-3.5 w-3.5 text-brand-500" /> Category Search
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink-600">
                Pick any point in the chain — Level, Subject, Category, Subcategory, Module, Exam Part, Question No. — and the
                remaining lists narrow automatically. On mobile the filters collapse into a stacked panel.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {FILTER_ORDER.map((field) => (
                  <span key={field.key} className="inline-flex items-center gap-1 rounded-lg bg-ink-100 px-2 py-1 text-[10.5px] font-bold text-ink-600">
                    <Filter className="h-3 w-3" /> {field.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-amber-900">
                <Lock className="h-3.5 w-3.5" /> This is a teaser
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-amber-800">
                {featureFlags.freeSearchLimit} free searches ({featureFlags.freeSearchScope} basis). Unlimited search across the
                full question bank is a Student Dashboard feature included with any purchase — never a silent dead end here.
              </p>
              <div className="mt-3 grid gap-2">
                <Button href="/packages" variant="primary" size="sm">
                  Unlock unlimited search · {formatMoney(combinedCollection.price)} <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Button href={user ? "/checkout" : "/register?next=/search"} variant="secondary" size="sm">
                  {user ? "Go to cart" : "Create a free account"}
                </Button>
              </div>
            </div>

            <div className="surface-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">States handled here</p>
              <ul className="mt-2.5 space-y-1.5 text-[12px] text-ink-600">
                {[
                  "Loading skeleton while the search runs",
                  "Empty result state with suggestions",
                  "Error state with a retry action",
                  "Limit-reached state with an upgrade prompt",
                  "Previous / Next navigation across results",
                ].map((line) => (
                  <li key={line} className="flex gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <InfoNote tone="brand">
              Sample bank only — the real question database and unlimited search live behind the Student Dashboard, which is out
              of scope for this build.
            </InfoNote>
          </aside>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="From search to purchase"
          title="Found the question you need? Unlock the whole bank."
          description="Search is the fastest way to feel the difference between guessing and knowing. Upgrade in two clicks."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { title: "Read a free preview", body: "10% of every subject, watermarked, no signup needed.", href: "/preview/jaibb-p1-s1", cta: "Open preview" },
            { title: "Compare packages", body: "Model A combined collection or Model B per-subject + BA bundle.", href: "/packages", cta: "Compare" },
            { title: "Go to Dashboard", body: "After purchase, unlimited search and full study tools open up.", href: "/dashboard", cta: "See the handoff" },
          ].map((card) => (
            <Link key={card.title} href={card.href} className="lift surface-card flex flex-col p-5">
              <h3 className="text-[14px] font-extrabold text-ink-950">{card.title}</h3>
              <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-ink-600">{card.body}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700">
                {card.cta} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
