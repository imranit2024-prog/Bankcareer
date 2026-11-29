"use client";

import Link from "next/link";
import { ArrowRight, Check, Clock, Layers, Scale } from "lucide-react";
import { exams, subjectsForExam } from "@/config/exams.config";
import { combinedCollection, noteTiers, packagesForExam } from "@/config/packages.config";
import { featureFlags } from "@/config/site.config";
import { formatMoney } from "@/lib/catalog";
import { useSession } from "@/components/auth-context";
import { Badge, Button, ConfigTag, Container, InfoNote, Section, SectionHeading } from "@/components/ui";
import { PackageShowcase } from "@/components/package-showcase";
import { FaqAccordion } from "@/components/faq-accordion";

export default function PackagesPage() {
  const { snapshot } = useSession();
  const model = featureFlags.packageModel;

  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <Container className="py-12">
          <SectionHeading
            eyebrow="Notes collection"
            title="Packages & pricing"
            description="Two package models are live at the same time because the final model has not been confirmed. Switch with one flag: featureFlags.packageModel."
            action={<ConfigTag label="[CONFIG] prices & durations are placeholders" />}
          />
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge tone="brand">Active model: {model}</Badge>
            <Badge tone="jade">Preview stays free: {featureFlags.previewPercent}% of every subject</Badge>
            <Badge tone="ink">Currency: {featureFlags.currency}</Badge>
            <Badge tone="amber">“BA” = {featureFlags.baLabelMeaning}</Badge>
          </div>
        </Container>
      </section>

      {model !== "perSubject" ? (
        <Section id="model-a">
          <SectionHeading
            eyebrow="Model A"
            title="Complete Notes Collection — one combined purchase"
            description="Three note tiers sold together. Hover (desktop) or tap Details (mobile) to reveal each note's description, duration and benefits."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <PackageShowcase examId="jaibb" snapshot={snapshot} showModelB={false} />
            <aside className="surface-card h-fit p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Inside the collection</p>
              <ul className="mt-3 space-y-3">
                {noteTiers.map((tier) => (
                  <li key={tier.id} className="rounded-xl border border-ink-100 bg-ink-50/70 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-extrabold text-ink-900">{tier.name}</p>
                      <span className="metric inline-flex items-center gap-1 rounded-lg bg-brand-900 px-2 py-1 text-[11px] font-black text-white">
                        <Clock className="h-3 w-3" /> {tier.durationDays}d
                      </span>
                    </div>
                    <p className="mt-1 text-[11.5px] text-ink-500">{tier.nameBn}</p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-ink-600">{tier.tagline}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <InfoNote tone="amber">
                  Unlock mode: <strong>{featureFlags.collectionUnlockMode}</strong> — all three notes unlock together and each
                  note's own countdown starts from the purchase date. [CONFIG] open flag.
                </InfoNote>
              </div>
              <Button href={`/packages/${combinedCollection.id}`} variant="primary" className="mt-4 w-full">
                Open package details page <ArrowRight className="h-4 w-4" />
              </Button>
            </aside>
          </div>
        </Section>
      ) : null}

      {model !== "combined" ? (
        <Section tone="muted" id="model-b">
          <SectionHeading
            eyebrow="Model B"
            title="Per-subject + all-subjects BA bundles"
            description="One expandable card per package type, each showing a per-subject price and a full-bundle (BA) price side by side. Expand to select individual subjects."
          />
          <div className="mt-8 space-y-10">
            {exams.map((exam) => (
              <div key={exam.id}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-ink-200 pb-3">
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight text-ink-950">
                      {exam.name} <span className="text-[13px] font-semibold text-ink-400">{exam.nameBn}</span>
                    </h3>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-[12px] text-ink-500">
                      <Layers className="h-3.5 w-3.5 text-brand-500" />
                      {subjectsForExam(exam.id).length} subjects · {packagesForExam(exam.id).length} package types
                      {exam.parts.length > 1 ? ` · parts: ${exam.parts.map((p) => p.name).join(", ")}` : ""}
                    </p>
                  </div>
                  <Link
                    href={`/exams/${exam.id}`}
                    className="focus-ring inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700 hover:text-brand-800"
                  >
                    {exam.code} category page <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <PackageShowcase examId={exam.id} snapshot={snapshot} showModelA={false} />
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section id="compare">
        <SectionHeading
          eyebrow="Side by side"
          title="Which model should you pick?"
          description="A quick comparison for candidates who decide on price and duration."
          action={<Scale className="h-5 w-5 text-ink-300" />}
        />
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-ink-100 bg-white text-left">
            <thead>
              <tr className="bg-ink-50 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
                <th className="px-4 py-3">Model</th>
                <th className="px-4 py-3">What you get</th>
                <th className="px-4 py-3">Price points</th>
                <th className="px-4 py-3">Access</th>
                <th className="px-4 py-3">Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-ink-100">
                <td className="px-4 py-3 text-[13px] font-extrabold text-ink-900">A · Complete Notes Collection</td>
                <td className="px-4 py-3 text-[12.5px] text-ink-600">
                  All three note tiers across every published subject (JAIBB, AIBB, DIB1, DIB2)
                </td>
                <td className="metric px-4 py-3 text-[13px] font-black text-brand-700">
                  {formatMoney(combinedCollection.price)}
                  <span className="ml-1.5 text-[11px] font-semibold text-ink-400 line-through">
                    {formatMoney(combinedCollection.compareAtPrice)}
                  </span>
                </td>
                <td className="px-4 py-3 text-[12.5px] text-ink-600">
                  {noteTiers.map((t) => `${t.durationDays}d`).join(" / ")} per tier
                </td>
                <td className="px-4 py-3 text-[12.5px] text-ink-600">Candidates sitting more than one exam</td>
              </tr>
              {packagesForExam("jaibb").map((pkg) => (
                <tr key={pkg.id} className="border-t border-ink-100">
                  <td className="px-4 py-3 text-[13px] font-extrabold text-ink-900">B · {pkg.title}</td>
                  <td className="px-4 py-3 text-[12.5px] text-ink-600">
                    {pkg.subjectIds.length} selectable subjects ({pkg.includes.slice(0, 2).join(", ")})
                  </td>
                  <td className="px-4 py-3 text-[12.5px] text-ink-700">
                    <span className="metric font-black">{formatMoney(pkg.perSubjectPrice)}</span> / subject ·{" "}
                    <span className="metric font-black text-brand-700">{formatMoney(pkg.bundlePrice)}</span> {pkg.bundleLabel}
                  </td>
                  <td className="px-4 py-3 text-[12.5px] text-ink-600">{pkg.accessDays} days</td>
                  <td className="px-4 py-3 text-[12.5px] text-ink-600">
                    {pkg.accessDays >= 90 ? "Full-length preparation" : pkg.accessDays >= 30 ? "Focused revision" : "Final week"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {[
            "Every price, duration and subject count on this page is configuration data — nothing is hardcoded into the layout.",
            "Preview access (10% of each subject) is never affected by which model you buy.",
            "Cart can mix a combined collection with individual subjects; checkout shows each line and its access duration.",
            "Expired access returns content to preview-only state and can be renewed at any time.",
          ].map((line) => (
            <li key={line} className="flex gap-2 rounded-xl border border-ink-100 bg-white px-3.5 py-2.5 text-[12.5px] text-ink-600">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jade-500" />
              {line}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" id="package-faq">
        <SectionHeading eyebrow="FAQ" title="Questions about packages, previews and payment" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <FaqAccordion groups={["packages", "preview", "payment"]} />
          <aside className="surface-card h-fit p-5">
            <p className="text-[13px] font-extrabold text-ink-900">Ready to unlock?</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">
              Add a package to your cart, then check out. Payment runs a simulated gateway flow until real credentials are
              supplied; on success you get the Dashboard handoff.
            </p>
            <div className="mt-4 grid gap-2">
              <Button href="/checkout" variant="primary" size="sm">
                Go to cart / checkout
              </Button>
              <Button href="/refund" variant="ghost" size="sm">
                Read the refund policy
              </Button>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
