import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs, type Faq } from "@/config/content.config";
import { Container, Section, SectionHeading, Badge } from "@/components/ui";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about BPEDIA packages, free previews, the advanced-search teaser and payments.",
};

const GROUPS: { key: Faq["group"]; title: string; description: string }[] = [
  { key: "general", title: "General", description: "What the platform is and how the Public Website relates to the Student Dashboard." },
  { key: "packages", title: "Packages & pricing", description: "Model A versus Model B, the BA label and unlock behaviour." },
  { key: "preview", title: "Free preview", description: "How much you can read, watermarking and disabled copy/download/print." },
  { key: "search", title: "Advanced search", description: "Free-search allowance, cascading filters and the upgrade path." },
  { key: "payment", title: "Payment & access", description: "Simulated gateway, failed payments and what happens after success." },
];

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <Container className="py-12">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="One configuration source feeds the Home page, the Package Details pages and this page, so answers never drift apart."
            action={<Badge tone="ink">{faqs.length} questions</Badge>}
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {GROUPS.map((group) => (
              <Link
                key={group.key}
                href={`#${group.key}`}
                className="focus-ring rounded-xl border border-ink-200 bg-white px-3.5 py-2 text-[12.5px] font-bold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
              >
                {group.title}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {GROUPS.map((group, index) => (
        <Section key={group.key} id={group.key} tone={index % 2 === 1 ? "muted" : "light"}>
          <SectionHeading eyebrow={group.title} title={group.description} />
          <div className="mt-6">
            <FaqAccordion groups={[group.key]} />
          </div>
        </Section>
      ))}

      <Section tone="dark">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-white">Still have a question?</h2>
            <p className="mt-1.5 max-w-xl text-[13.5px] text-brand-100/80">
              Support answers within one working day. For payment issues, include your order reference.
            </p>
          </div>
          <Link
            href="/contact"
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-amber-glow px-5 py-3 text-sm font-black text-ink-950 transition hover:brightness-105"
          >
            Contact support <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
