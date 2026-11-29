import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Eye, Layers } from "lucide-react";
import { exams, subjectsForExam } from "@/config/exams.config";
import { packagesForExam } from "@/config/packages.config";
import { Badge, Button, ConfigTag, Container, Section, SectionHeading } from "@/components/ui";
import { formatMoney } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Exams — JAIBB, AIBB & DIB",
  description: "Browse the JAIBB, AIBB and DIB (Parts 1 & 2) exam categories, their subjects, free previews and package options.",
};

export default function ExamsIndexPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <Container className="py-12">
          <SectionHeading
            eyebrow="Exam categories"
            title="Choose the exam you are preparing for"
            description="Each category page lists its [CONFIG] subject set, whether a free preview exists, your purchase status when you are logged in, and the package options available."
            action={<ConfigTag label="[CONFIG] subject lists pending" />}
          />
        </Container>
      </section>

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {exams.map((exam) => {
            const list = subjectsForExam(exam.id);
            const previews = list.filter((s) => s.previewAvailable).length;
            const packages = packagesForExam(exam.id);
            const cheapest = Math.min(...packages.map((p) => p.perSubjectPrice));
            return (
              <article key={exam.id} className="lift surface-card flex flex-col overflow-hidden">
                <div className="h-1.5 w-full" style={{ backgroundColor: exam.accent }} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-black tracking-tight text-ink-950">{exam.name}</h2>
                      <p className="text-[13px] font-medium text-ink-400">{exam.nameBn}</p>
                    </div>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ backgroundColor: exam.accent }}>
                      <BookOpenCheck className="h-5 w-5" />
                    </span>
                  </div>

                  <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.1em] text-ink-400">{exam.fullName}</p>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-600">{exam.description}</p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { icon: Layers, value: `${list.length}`, label: "subjects" },
                      { icon: Eye, value: `${previews}`, label: "previews" },
                      { icon: BookOpenCheck, value: `${packages.length}`, label: "packages" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-xl bg-ink-50 px-2 py-2 text-center">
                        <item.icon className="mx-auto h-3.5 w-3.5 text-brand-500" />
                        <p className="metric mt-1 text-base font-black text-ink-900">{item.value}</p>
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-ink-400">{item.label}</p>
                      </div>
                    ))}
                  </div>

                  {exam.parts.length > 1 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exam.parts.map((part) => (
                        <Badge key={part.id} tone="amber">
                          {part.name}
                        </Badge>
                      ))}
                    </div>
                  ) : null}

                  <p className="mt-4 text-[12px] text-ink-500">
                    From <span className="metric font-black text-ink-900">{formatMoney(cheapest)}</span> per subject ·{" "}
                    <span className="metric font-black text-ink-900">{formatMoney(packages[0]?.bundlePrice ?? cheapest)}</span> BA bundle
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button href={`/exams/${exam.id}`} variant="primary" size="sm">
                      Open category <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                    <Button href={`/exams/${exam.id}?view=packages`} variant="secondary" size="sm">
                      See packages
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4">
          <p className="text-[12.5px] text-ink-600">
            Subject names are placeholders until the client supplies the real syllabus for JAIBB, AIBB, DIB1 and DIB2.
          </p>
          <Link href="/contact" className="focus-ring ml-auto text-[12.5px] font-bold text-brand-700 hover:underline">
            Request a subject or exam
          </Link>
        </div>
      </Section>
    </>
  );
}
