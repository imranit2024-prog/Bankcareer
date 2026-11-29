"use client";

import Link from "next/link";
import { ArrowRight, BookOpenCheck, Construction, LayoutDashboard, Search, Video, Zap } from "lucide-react";
import { useSession } from "@/components/auth-context";
import { featureFlags } from "@/config/site.config";
import { Badge, Button, ConfigTag, Container, InfoNote, Section, SectionHeading } from "@/components/ui";

const dashboardFeatures = [
  { icon: BookOpenCheck, title: "My Preparation", body: "Full unlocked notes, section progress, bookmarks and reading history." },
  { icon: Search, title: "Unlimited advanced search", body: "The full question bank with explanations — no free-search counter." },
  { icon: LayoutDashboard, title: "MCQ tests & progress report", body: "Real timed attempts, section-wise accuracy and improvement plans." },
  { icon: Video, title: "Live classes", body: "Join links, calendar and recordings for purchased sessions." },
  { icon: Zap, title: "Quick solutions", body: "Post a question and track the answered queue." },
];

export default function DashboardHandoffPage() {
  const { user, snapshot } = useSession();

  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <Container className="py-12">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="amber">
              <Construction className="h-3 w-3" /> Placeholder route
            </Badge>
            <Badge tone={snapshot.activePurchases.length > 0 ? "jade" : "ink"}>
              {snapshot.activePurchases.length > 0
                ? `${snapshot.activePurchases.length} active purchase(s)`
                : user
                  ? "No active purchase on this account"
                  : "Not logged in"}
            </Badge>
            <ConfigTag label="Student Dashboard out of scope" />
          </div>
          <div className="mt-4">
            <SectionHeading
              eyebrow="Handoff point"
              title="Student Dashboard"
              description="This page is where the Public Website stops. After a successful purchase, “Start Preparation” and every “Go to Dashboard” button land here. The real Dashboard — preparation tracking, MCQ test-taking, note reading, live-class joining and learning history — is a separate application and is explicitly not part of this build."
            />
          </div>

          <div className="mt-6">
            <InfoNote tone="amber">
              Nothing on this page reads or writes learning data. It exists so that every post-purchase moment in the Public
              Website has a real, clearly-labelled destination instead of a dead link.
            </InfoNote>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="What the real Dashboard contains" title="Five modules, all out of scope here" />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {dashboardFeatures.map((feature) => (
                <div key={feature.title} className="surface-card relative overflow-hidden p-5">
                  <span className="absolute right-4 top-4 rounded-md bg-ink-100 px-1.5 py-0.5 text-[9.5px] font-black uppercase tracking-wide text-ink-500">
                    not built
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <feature.icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-[14px] font-extrabold text-ink-950">{feature.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">{feature.body}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="surface-card h-fit p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Your access snapshot</p>
            {snapshot.activePurchases.length > 0 ? (
              <ul className="mt-3 space-y-2.5">
                {snapshot.activePurchases.map((purchase) => (
                  <li key={purchase.label} className="rounded-xl border border-jade-100 bg-jade-50/70 p-3">
                    <p className="text-[12.5px] font-extrabold text-ink-900">{purchase.label}</p>
                    <p className="mt-0.5 text-[11.5px] text-ink-600">{purchase.sublabel}</p>
                    <p className="metric mt-1 text-[11.5px] font-bold text-jade-700">
                      expires {new Date(purchase.expiresAt).toLocaleDateString("en-GB")}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-3 rounded-xl border border-ink-100 bg-ink-50 p-4">
                <p className="text-[12.5px] font-bold text-ink-800">
                  {user ? "No active purchase yet." : "You are browsing as a visitor."}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-ink-600">
                  {snapshot.anyExpired
                    ? "Previous access has expired — renew to reopen the full notes."
                    : "Free previews and 3 free searches stay available. Purchase to unlock the Dashboard."}
                </p>
                <div className="mt-3 grid gap-2">
                  <Button href="/packages" variant="primary" size="sm">
                    See packages
                  </Button>
                  <Button href={user ? "/checkout" : "/register?next=/packages"} variant="secondary" size="sm">
                    {user ? "Go to cart" : "Create free account"}
                  </Button>
                </div>
              </div>
            )}

            <div className="mt-4 rounded-xl bg-ink-50 px-3.5 py-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">Subjects unlocked</p>
              <p className="metric mt-1 text-2xl font-black text-ink-900">
                {Object.values(snapshot.bySubject).filter((s) => s === "purchased").length}
              </p>
              <p className="text-[11px] text-ink-400">
                {snapshot.anyExpired
                  ? `${Object.values(snapshot.bySubject).filter((s) => s === "expired").length} expired line(s)`
                  : "no expired access"}
              </p>
            </div>

            <Link
              href="/"
              className="focus-ring mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700 hover:underline"
            >
              Back to the Public Website <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </aside>
        </div>
      </Section>

      <Section tone="muted">
        <div className="surface-card grid gap-6 p-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Still deciding?"
              title="Use the free preview and the search teaser before you buy"
              description={`${featureFlags.previewPercent}% of every subject is free to read and advanced search is free to try — no payment needed to evaluate the platform.`}
            />
            <div className="mt-5 flex flex-wrap gap-2">
              <Button href="/preview/jaibb-p1-s1" variant="primary">
                Open free preview
              </Button>
              <Button href="/search" variant="secondary">
                Try advanced search
              </Button>
              <Button href="/packages" variant="ghost">
                Compare packages
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-ink-100 bg-ink-50 p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Scope guard</p>
            <ul className="mt-2.5 space-y-2 text-[12.5px] leading-snug text-ink-600">
              {[
                "No preparation tracking screen is built here.",
                "No real MCQ test-taking, note reading or live-class joining.",
                "No Admin configuration panel exists in this build.",
                "Every post-purchase moment stops at this labelled handoff.",
              ].map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-rose-500" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
