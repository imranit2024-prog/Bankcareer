import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { legalPages } from "@/config/legal.config";
import { site } from "@/config/site.config";
import { Badge, ConfigTag, Container } from "@/components/ui";

export function LegalPageView({ pageKey }: { pageKey: keyof typeof legalPages }) {
  const page = legalPages[pageKey];
  const others = (Object.keys(legalPages) as (keyof typeof legalPages)[]).filter((key) => key !== pageKey);

  return (
    <Container className="py-12">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="focus-ring inline-flex items-center gap-1.5 text-[12.5px] font-bold text-ink-500 hover:text-brand-700">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to home
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-900 text-white">
            <FileText className="h-4 w-4" />
          </span>
          <Badge tone="ink">{page.updated}</Badge>
          <ConfigTag label="placeholder legal text" />
        </div>

        <h1 className="mt-4 text-[clamp(1.7rem,3.8vw,2.4rem)] font-black leading-tight tracking-tight text-ink-950">
          {page.title}
        </h1>
        <p className="mt-3 text-[14px] leading-relaxed text-ink-600">{page.intro}</p>

        <div className="mt-8 space-y-6">
          {page.sections.map((section) => (
            <section key={section.heading} className="surface-card p-5 sm:p-6">
              <h2 className="text-[15px] font-extrabold tracking-tight text-ink-950">{section.heading}</h2>
              <div className="mt-2.5 space-y-2">
                {section.body.map((paragraph, i) => (
                  <p key={i} className="text-[13.5px] leading-relaxed text-ink-600">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4">
          <p className="text-[12.5px] text-ink-600">
            Questions about this policy? Email {site.supportEmail}.
          </p>
          <div className="ml-auto flex flex-wrap gap-2">
            {others.map((key) => (
              <Link
                key={key}
                href={`/${key === "terms" ? "terms" : key}`}
                className="focus-ring rounded-lg border border-ink-200 px-3 py-1.5 text-[12px] font-bold text-ink-700 hover:border-brand-300 hover:text-brand-700"
              >
                {legalPages[key].title}
              </Link>
            ))}
            <Link
              href="/contact"
              className="focus-ring rounded-lg bg-brand-600 px-3 py-1.5 text-[12px] font-bold text-white hover:bg-brand-700"
            >
              Contact support
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
