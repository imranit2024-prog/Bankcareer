import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, Flag, Sparkles, Users } from "lucide-react";
import { aboutContent, features } from "@/config/content.config";
import { exams } from "@/config/exams.config";
import { noteTiers } from "@/config/packages.config";
import { featureFlags, openFlags, site } from "@/config/site.config";
import { Badge, Button, ConfigTag, Container, Section, SectionHeading, Stat } from "@/components/ui";

export const metadata: Metadata = {
  title: "About BPEDIA",
  description: "What BPEDIA is, who it is for, why it helps — plus the open configuration flags awaiting client confirmation.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <Container className="relative py-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-100">
            <Compass className="h-3.5 w-3.5 text-amber-glow" /> About us
          </span>
          <h1 className="mt-4 max-w-3xl text-[clamp(1.9rem,4.4vw,2.9rem)] font-black leading-[1.08] tracking-tight">
            One searchable library for Bangladesh&apos;s banking exams
          </h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-brand-100/85">{aboutContent.intro}</p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: `${exams.length}`, label: "exam categories" },
              { value: `${noteTiers.length}`, label: "note tiers" },
              { value: `${featureFlags.previewPercent}%`, label: "free preview" },
              { value: `${featureFlags.freeSearchLimit}`, label: "free searches" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/12 bg-white/6 px-3 py-2.5">
                <p className="metric text-2xl font-black text-white">{item.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-200/85">{item.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Section id="who-for">
        <SectionHeading
          eyebrow="Who it is for"
          title="Built for exam-anxious banking candidates"
          description="Not a general study app — a focused companion for the three diploma tracks run by the Institute of Bankers, Bangladesh."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {aboutContent.whoFor.map((line) => (
            <div key={line} className="lift surface-card flex items-start gap-3 p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <Users className="h-4 w-4" />
              </span>
              <p className="text-[13.5px] leading-relaxed text-ink-700">{line}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" id="why">
        <SectionHeading
          eyebrow="Why it helps"
          title="Three pillars: Learn · Practice · Support"
          description="Every screen on the Public Website communicates the same three pillars, so a visitor understands the offer in minutes."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {aboutContent.whyItHelps.map((line) => (
            <div key={line} className="lift surface-card flex items-start gap-3 p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-jade-50 text-jade-600">
                <BadgeCheck className="h-4 w-4" />
              </span>
              <p className="text-[13.5px] leading-relaxed text-ink-700">{line}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.slice(0, 4).map((feature) => (
            <Stat key={feature.id} value={feature.stat} label={`${feature.title} · ${feature.statLabel}`} />
          ))}
        </div>
      </Section>

      <Section id="principles">
        <SectionHeading eyebrow="Product principles" title="How we decided what to build" />
        <ol className="mt-6 grid gap-3 md:grid-cols-3">
          {aboutContent.principles.map((principle, index) => (
            <li key={principle} className="surface-card p-5">
              <span className="metric grid h-9 w-9 place-items-center rounded-xl bg-brand-900 text-[13px] font-black text-white">
                {index + 1}
              </span>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-700">{principle}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted" id="scope">
        <SectionHeading
          eyebrow="Scope of this build"
          title="Public Website only"
          description="The Student Dashboard and the Admin configuration panel are separate applications and are explicitly out of scope here."
          action={<ConfigTag label="scope guard" />}
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="surface-card p-5">
            <p className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-jade-700">
              <Sparkles className="h-4 w-4" /> Built here
            </p>
            <ul className="mt-3 grid gap-2 text-[12.5px] text-ink-700 sm:grid-cols-2">
              {[
                "Marketing / landing pages",
                "Exam & subject browsing",
                "Package & pricing presentation (both models)",
                "Free 10% content preview",
                "Advanced-search teaser with free counter",
                "Live-class & quick-solution previews",
                "Registration / login",
                "Cart, checkout & payment flow (simulated)",
                "Static & legal support pages",
              ].map((line) => (
                <li key={line} className="flex gap-1.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-jade-500" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="surface-card p-5">
            <p className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-rose-700">
              <Flag className="h-4 w-4" /> Deliberately not built
            </p>
            <ul className="mt-3 grid gap-2 text-[12.5px] text-ink-700 sm:grid-cols-2">
              {[
                "Real Student Dashboard screens",
                "Preparation tracking / learning history",
                "Real MCQ test-taking",
                "Real note reading experience",
                "Real live-class joining links",
                "Admin configuration panel",
                "Real payment-gateway integration",
                "Hardcoded real syllabus or final prices",
              ].map((line) => (
                <li key={line} className="flex gap-1.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-rose-500" />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Badge tone="amber">Every post-purchase moment stops at a labelled handoff</Badge>
            </div>
          </div>
        </div>
      </Section>

      <Section id="open-flags">
        <SectionHeading
          eyebrow="Open flags"
          title="Confirm these before final launch"
          description="Each item is built to the stated default assumption and stays easy to change — they live in src/config/site.config.ts."
        />
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[680px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-ink-100 bg-white text-left">
            <thead>
              <tr className="bg-ink-50 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
                <th className="px-4 py-3">Flag</th>
                <th className="px-4 py-3">Default assumption in this build</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {openFlags.map((flag) => (
                <tr key={flag.flag} className="border-t border-ink-100 align-top">
                  <td className="px-4 py-3 text-[13px] font-extrabold text-ink-900">{flag.flag}</td>
                  <td className="px-4 py-3 text-[12.5px] leading-relaxed text-ink-600">{flag.defaultAssumption}</td>
                  <td className="px-4 py-3">
                    <Badge tone="amber">{flag.status}</Badge>
                  </td>
                </tr>
              ))}
              <tr className="border-t border-ink-100 align-top">
                <td className="px-4 py-3 text-[13px] font-extrabold text-ink-900">Live configuration values</td>
                <td className="px-4 py-3 text-[12.5px] text-ink-600">
                  packageModel: <strong>{featureFlags.packageModel}</strong> · freeSearchLimit:{" "}
                  <strong>{featureFlags.freeSearchLimit}</strong> ({featureFlags.freeSearchScope}) · previewUnit:{" "}
                  <strong>{featureFlags.previewUnit}</strong> · collectionUnlockMode:{" "}
                  <strong>{featureFlags.collectionUnlockMode}</strong> · BA label: <strong>{featureFlags.baLabelMeaning}</strong> ·
                  gateway: <strong>{featureFlags.paymentGateway}</strong>
                </td>
                <td className="px-4 py-3">
                  <Badge tone="jade">Editable data</Badge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              invert
              eyebrow="Talk to us"
              title={`${site.name} — ${site.tagline}`}
              description="Questions about packages, previews, the search teaser or a custom institutional plan? Support answers within one working day."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" variant="gold" size="lg">
                Contact support <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href="/faq"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-white/20"
              >
                Read the FAQ
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/8 p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-200">Direct contact</p>
            <ul className="mt-3 space-y-2 text-[13px] text-brand-50">
              <li>
                <span className="font-bold text-white">Email:</span> {site.supportEmail}
              </li>
              <li>
                <span className="font-bold text-white">Phone:</span> {site.supportPhone}
              </li>
              <li>
                <span className="font-bold text-white">Hours:</span> {site.supportHours}
              </li>
              <li>
                <span className="font-bold text-white">Address:</span> {site.address}
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
