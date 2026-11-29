"use client";

import Link from "next/link";
import { ArrowRight, LifeBuoy, RotateCcw, XCircle } from "lucide-react";
import { useSession } from "@/components/auth-context";
import { formatMoney } from "@/lib/catalog";
import { Badge, Button, Container, InfoNote } from "@/components/ui";

export default function CheckoutFailedPage() {
  const { lastOrder } = useSession();
  const order = lastOrder && lastOrder.status === "failed" ? lastOrder : null;

  return (
    <Container className="py-14">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-rose-200 bg-white p-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-rose-50 text-rose-600">
            <XCircle className="h-8 w-8" />
          </span>
          <h1 className="mt-5 text-[clamp(1.6rem,3.6vw,2.3rem)] font-black leading-tight tracking-tight text-ink-950">
            Payment failed or was left incomplete
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-ink-600">
            Nothing was unlocked and no access was granted. You are back on the website with your cart preserved, so you can retry
            immediately or choose a different payment method.
          </p>

          {order ? (
            <div className="mt-6 rounded-2xl border border-ink-100 bg-ink-50 p-5 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[12.5px] font-extrabold text-ink-900">
                  Reference <span className="metric">{order.reference}</span>
                </p>
                <Badge tone="rose">{order.status}</Badge>
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink-600">
                {order.failureReason ?? "The simulated gateway declined this transaction."}
              </p>
              <ul className="mt-3 space-y-1.5">
                {order.lines.map((line) => (
                  <li key={line.id} className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2">
                    <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-ink-700">{line.label}</span>
                    <span className="metric shrink-0 text-[12.5px] font-black text-ink-900">{formatMoney(line.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-right text-[13px] font-extrabold text-ink-900">
                Amount due: <span className="metric text-brand-700">{formatMoney(order.total)}</span>
              </p>
            </div>
          ) : (
            <div className="mt-6">
              <InfoNote tone="amber">
                No failed order is recorded on this device. Your cart is stored locally in this browser, so you can still retry
                checkout.
              </InfoNote>
            </div>
          )}

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/checkout" variant="primary" size="lg">
              <RotateCcw className="h-4 w-4" /> Retry payment <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/packages" variant="secondary" size="lg">
              Change package
            </Button>
            <Button href="/contact" variant="ghost" size="lg">
              <LifeBuoy className="h-4 w-4" /> Contact support
            </Button>
          </div>

          <div className="mt-7 grid gap-3 text-left sm:grid-cols-3">
            {[
              { title: "Why show a failure?", body: "The real gateway must return a clear, recoverable failure state — this is that state." },
              { title: "Try another method", body: "Card, bKash, Nagad or net banking are all available at checkout (simulated here)." },
              { title: "Cart is safe", body: "Lines stay in this browser until you complete a payment or remove them." },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl border border-ink-100 bg-white p-4">
                <p className="text-[12.5px] font-extrabold text-ink-900">{card.title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-ink-500">{card.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[11.5px] text-ink-400">
            Need help? <Link href="/contact" className="font-bold text-brand-700 hover:underline">Contact support</Link> ·{" "}
            <Link href="/refund" className="font-bold text-brand-700 hover:underline">Refund policy</Link>
          </p>
        </div>
      </div>
    </Container>
  );
}
