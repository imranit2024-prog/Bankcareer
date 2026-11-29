"use client";

import Link from "next/link";
import { ArrowRight, Info, Lock, MonitorPlay, Zap } from "lucide-react";
import { liveClasses } from "@/config/content.config";
import { combinedCollection } from "@/config/packages.config";
import { formatMoney } from "@/lib/catalog";
import { useSession } from "@/components/auth-context";
import { Badge, Button, ConfigTag, Container, InfoNote, Section, SectionHeading } from "@/components/ui";
import { LiveClassesPreview, QuickSolutionPreview } from "@/components/live-support-preview";
import { FaqAccordion } from "@/components/faq-accordion";

export default function LiveClassesPage() {
  const { user, snapshot } = useSession();
  const purchased = snapshot.activePurchases.length > 0;

  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <Container className="py-12">
          <SectionHeading
            eyebrow="Support pillar"
            title="Live Classes & Quick Solutions"
            description="Preview only: sample upcoming classes and one sample solved question, so you can judge the experience before purchasing. No real meeting links and no live solution database are exposed here."
            action={
              <div className="flex flex-wrap gap-2">
                <Badge tone={purchased ? "jade" : "amber"}>
                  {purchased ? <MonitorPlay className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                  {purchased ? "Active purchase detected" : "Visitor / non-purchaser view"}
                </Badge>
                <ConfigTag label="sample content only" />
              </div>
            }
          />
          <div className="mt-6">
            <InfoNote tone="brand">
              <Info className="mr-1 inline h-3.5 w-3.5" />
              For a non-purchasing visitor, “Join” routes to {user ? "the package list (purchase)" : "Register"} — never to a real
              Google Meet / Zoom link. “View full solution” behaves the same way.
            </InfoNote>
          </div>
        </Container>
      </section>

      <Section id="live-classes">
        <SectionHeading
          eyebrow="Live classes"
          title={`Next ${liveClasses.length} sample sessions`}
          description="Topic, date/time and instructor (photo placeholder). Seats, timings and instructors are configuration data."
        />
        <div className="mt-8">
          <LiveClassesPreview />
        </div>
      </Section>

      <Section tone="muted" id="quick-solutions">
        <SectionHeading
          eyebrow="Quick solutions"
          title="One sample solved question, in the real format"
          description="Question → answer → step-by-step explanation → tags. The full solution is gated behind purchase."
          action={
            <Badge tone="jade">
              <Zap className="h-3 w-3" /> Typical response: {liveClasses.length > 0 ? "< 24h" : "—"}
            </Badge>
          }
        />
        <div className="mt-8">
          <QuickSolutionPreview />
        </div>
      </Section>

      <Section id="unlock">
        <div className="surface-card grid gap-6 p-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Unlock the real thing"
              title="Live classes and the quick-solution queue open with any purchase"
              description="The Complete Notes Collection includes live-class access and priority quick solutions while the bundle is active."
            />
            <div className="mt-5 flex flex-wrap gap-2">
              <Button href={`/packages/${combinedCollection.id}`} variant="primary">
                Purchase {formatMoney(combinedCollection.price)} <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={user ? "/checkout" : "/register?next=/live-classes"} variant="secondary">
                {user ? "Go to cart" : "Create a free account"}
              </Button>
              <Button href="/dashboard" variant="ghost">
                {purchased ? "Go to Dashboard" : "See the Dashboard handoff"}
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-ink-100 bg-ink-50 p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">What purchased students get</p>
            <ul className="mt-3 space-y-2 text-[12.5px] text-ink-700">
              {[
                "Join links for scheduled live classes inside the Student Dashboard",
                "Recordings for sessions you missed",
                "Post a question and receive a worked solution with explanation and tags",
                "Class calendar synced to your exam parts and subjects",
              ].map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                  {line}
                </li>
              ))}
            </ul>
            <Link href="/faq" className="focus-ring mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700 hover:underline">
              Read the FAQ <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="muted" id="support-faq">
        <SectionHeading eyebrow="FAQ" title="Live classes & support questions" />
        <div className="mt-6">
          <FaqAccordion groups={["general", "payment"]} limit={5} />
        </div>
      </Section>
    </>
  );
}
