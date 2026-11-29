"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarClock, CheckCircle2, LayoutDashboard, Package } from "lucide-react";
import { useSession } from "@/components/auth-context";
import { formatMoney } from "@/lib/catalog";
import { Badge, Button, Container, InfoNote } from "@/components/ui";

export default function CheckoutSuccessPage() {
  const { lastOrder } = useSession();
  const order = lastOrder && lastOrder.status === "paid" ? lastOrder : null;

  if (!order) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-ink-100 bg-white p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-ink-100 text-ink-500">
            <Package className="h-6 w-6" />
          </span>
          <h1 className="mt-4 text-xl font-black text-ink-950">No completed order on this device</h1>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
            This is a static demo: completed orders are remembered in this browser only. If you just paid, return to checkout and
            run the simulated payment again — nothing is charged.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button href="/checkout" variant="primary">
              Return to checkout
            </Button>
            <Button href="/packages" variant="secondary">
              Browse packages
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 text-white">
        <div className="grid-lines absolute inset-0 opacity-40" />
        <Container className="relative py-14">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/15 backdrop-blur">
              <BadgeCheck className="h-8 w-8" />
            </span>
            <h1 className="mt-5 text-[clamp(1.8rem,4.2vw,2.8rem)] font-black leading-tight tracking-tight">
              Payment successful — you&apos;re in.
            </h1>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/85">
              Reference <span className="font-black text-white">{order.reference}</span> ·{" "}
              <span className="metric font-black text-white">{formatMoney(order.total)}</span> paid via {order.method} (simulated
              gateway)
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/dashboard"
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-black text-brand-800 transition hover:bg-brand-50"
              >
                <LayoutDashboard className="h-4 w-4" /> Start Preparation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/exams"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-white/20"
              >
                Keep exploring exams
              </Link>
            </div>
            <p className="mt-4 text-[11.5px] text-white/70">
              “Start Preparation” is the handoff point into the Student Dashboard — the Dashboard itself is outside this build, so
              it opens a clearly-labelled placeholder route.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-10">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div className="surface-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-ink-100 bg-ink-50 px-5 py-3">
              <p className="text-[13px] font-extrabold text-ink-900">What you unlocked</p>
              <Badge tone="jade">{order.status}</Badge>
            </div>
            <ul className="divide-y divide-ink-100">
              {order.purchases.map((row) => (
                <li key={row.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-jade-50 text-jade-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-extrabold text-ink-900">{row.label}</span>
                    <span className="block text-[11.5px] text-ink-500">
                      {row.subjectIds.length} subject{row.subjectIds.length === 1 ? "" : "s"} · {row.accessDays}-day access ·{" "}
                      {row.kind}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-ink-100 px-2.5 py-1.5 text-[11px] font-bold text-ink-700">
                    <CalendarClock className="h-3.5 w-3.5" />
                    expires {new Date(row.expiresAt).toLocaleDateString("en-GB")}
                  </span>
                  <span className="metric text-[13.5px] font-black text-ink-900">{formatMoney(row.amount)}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 bg-white px-5 py-4">
              <p className="text-[12.5px] text-ink-600">
                Created {new Date(order.createdAt).toLocaleString("en-GB")} · method {order.method} · gateway ref{" "}
                {order.reference}
              </p>
              <p className="metric text-lg font-black text-ink-950">Total {formatMoney(order.total)}</p>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="surface-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Next steps</p>
              <ol className="mt-3 space-y-2.5">
                {[
                  { title: "Open the Student Dashboard", body: "Full notes, unlimited search, MCQ sets and live classes.", href: "/dashboard" },
                  { title: "Check your access duration", body: "Each purchased line shows its own expiry above.", href: "/packages" },
                  { title: "Read the refund policy", body: "Placeholder policy covering duplicate and failed payments.", href: "/refund" },
                ].map((step, i) => (
                  <li key={step.title}>
                    <Link href={step.href} className="focus-ring group flex gap-3 rounded-xl border border-ink-100 bg-white p-3 hover:border-brand-200">
                      <span className="metric grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-50 text-[11px] font-black text-brand-700">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block text-[12.5px] font-bold text-ink-900 group-hover:text-brand-700">{step.title}</span>
                        <span className="block text-[11.5px] text-ink-500">{step.body}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
            <InfoNote tone="jade">
              Static demo: this confirmation is generated in your browser. No payment was processed and no data left this device.
            </InfoNote>
          </aside>
        </div>
      </Container>
    </>
  );
}
