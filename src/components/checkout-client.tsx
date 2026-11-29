"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  Lock,
  ShoppingCart,
  Trash2,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/components/auth-context";
import { useCart } from "@/components/cart-context";
import { formatMoney } from "@/lib/catalog";
import { featureFlags } from "@/config/site.config";
import { Badge, ConfigTag, EmptyState, InfoNote } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { AuthUser } from "@/components/auth-context";

const METHODS = [
  { id: "card", label: "Card (Visa / Mastercard)", note: "Simulated" },
  { id: "bkash", label: "bKash", note: "Simulated" },
  { id: "nagad", label: "Nagad", note: "Simulated" },
  { id: "netbanking", label: "Net banking", note: "Simulated" },
];

/**
 * Checkout (FRD Page 8). Payment is a SIMULATED flow — no real gateway is wired
 * (featureFlags.paymentGateway). Success routes to the confirmation screen with a
 * Dashboard handoff; failure returns to the website with the cart preserved.
 */
export function CheckoutClient({ account }: { account: AuthUser | null }) {
  const router = useRouter();
  const cart = useCart();
  const { user, completePurchase } = useAuth();
  const [method, setMethod] = useState("card");
  const [outcome, setOutcome] = useState<"success" | "failure">("success");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const effectiveUser = user ?? account;

  const pay = async () => {
    setBusy(true);
    setError(null);
    // Static site: the "gateway" is simulated locally; no order is sent anywhere.
    const order = completePurchase(cart.lines, method, outcome);
    if (order.status === "paid") {
      cart.clear();
      router.push(`/checkout/success?ref=${order.reference}`);
    } else {
      router.push(`/checkout/failed?ref=${order.reference}`);
    }
    setBusy(false);
  };

  if (!effectiveUser) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <EmptyState
          title="Log in to check out"
          description="Purchases are tied to an account so access duration, expiry and the Dashboard handoff work correctly. Your cart is preserved while you sign in."
          icon={<Lock className="h-7 w-7" />}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Link
                href="/login?next=/checkout"
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700"
              >
                Log in <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/register?next=/checkout"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-bold text-ink-700 hover:border-brand-300"
              >
                Register free
              </Link>
            </div>
          }
        />
        <div className="surface-card p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">In your cart</p>
          {cart.lines.length === 0 ? (
            <p className="mt-2 text-[12.5px] text-ink-500">Empty — browse the Notes Collection to add a package.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {cart.lines.map((line) => (
                <li key={line.id} className="flex items-center justify-between gap-2 rounded-lg bg-ink-50 px-3 py-2">
                  <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-ink-700">{line.label}</span>
                  <span className="metric text-[12.5px] font-black text-ink-900">{formatMoney(line.price)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  if (!cart.ready) {
    return <div className="skeleton h-64 w-full rounded-3xl" />;
  }

  if (cart.lines.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Add the Complete Notes Collection, a per-subject line, or an all-subjects BA bundle, then come back to check out."
        icon={<ShoppingCart className="h-7 w-7" />}
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Link
              href="/packages"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700"
            >
              Browse packages <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/exams"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-bold text-ink-700 hover:border-brand-300"
            >
              Browse exams
            </Link>
          </div>
        }
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <div className="space-y-4">
        <div className="surface-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-ink-100 bg-ink-50 px-5 py-3">
            <p className="text-[13px] font-extrabold text-ink-900">Selected package / subjects</p>
            <Badge tone="ink">{cart.lines.length} line{cart.lines.length === 1 ? "" : "s"}</Badge>
          </div>
          <ul className="divide-y divide-ink-100">
            {cart.lines.map((line) => (
              <li key={line.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  {line.kind === "collection" ? <Lock className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-extrabold text-ink-900">{line.label}</span>
                  {line.sublabel ? <span className="block text-[11.5px] text-ink-500">{line.sublabel}</span> : null}
                  <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-ink-100 px-1.5 py-0.5 text-[10.5px] font-bold text-ink-600">
                    <Clock className="h-3 w-3" /> {line.accessDays}-day access
                  </span>
                </span>
                <span className="metric text-[15px] font-black text-ink-900">{formatMoney(line.price)}</span>
                <button
                  type="button"
                  onClick={() => cart.remove(line.id)}
                  aria-label={`Remove ${line.label}`}
                  className="focus-ring grid h-8 w-8 place-items-center rounded-lg text-ink-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card p-5">
          <p className="text-[13px] font-extrabold text-ink-900">Contact for this order</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Name</span>
              <input value={effectiveUser.name} readOnly className="w-full rounded-xl border border-ink-200 bg-ink-50 px-3.5 py-3 text-sm text-ink-700" />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Email</span>
              <input value={effectiveUser.email} readOnly className="w-full rounded-xl border border-ink-200 bg-ink-50 px-3.5 py-3 text-sm text-ink-700" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">
                Phone <span className="font-medium normal-case text-ink-400">(for payment confirmation)</span>
              </span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1XXX-XXXXXX"
                className="focus-ring w-full rounded-xl border border-ink-200 bg-white px-3.5 py-3 text-sm text-ink-900 placeholder:text-ink-400"
              />
            </label>
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 text-[13px] font-extrabold text-ink-900">
              <CreditCard className="h-4 w-4 text-brand-600" /> Payment
            </p>
            <Badge tone="amber">
              Gateway: {featureFlags.paymentGateway} — no real integration
            </Badge>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {METHODS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMethod(item.id)}
                aria-pressed={method === item.id}
                className={cn(
                  "focus-ring flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition",
                  method === item.id ? "border-brand-400 bg-brand-50 ring-1 ring-brand-200" : "border-ink-200 bg-white hover:border-brand-200",
                )}
              >
                <span
                  className={cn(
                    "grid h-4 w-4 shrink-0 place-items-center rounded-full border",
                    method === item.id ? "border-brand-600 bg-brand-600 text-white" : "border-ink-300",
                  )}
                >
                  {method === item.id ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-bold text-ink-900">{item.label}</span>
                  <span className="block text-[10.5px] text-ink-400">{item.note}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-ink-300 bg-ink-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              Simulated gateway outcome (demo control)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setOutcome("success")}
                aria-pressed={outcome === "success"}
                className={cn(
                  "focus-ring inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[12.5px] font-bold transition",
                  outcome === "success" ? "border-jade-300 bg-jade-50 text-jade-700" : "border-ink-200 bg-white text-ink-600",
                )}
              >
                <CheckCircle2 className="h-4 w-4" /> Payment succeeds
              </button>
              <button
                type="button"
                onClick={() => setOutcome("failure")}
                aria-pressed={outcome === "failure"}
                className={cn(
                  "focus-ring inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[12.5px] font-bold transition",
                  outcome === "failure" ? "border-rose-300 bg-rose-50 text-rose-700" : "border-ink-200 bg-white text-ink-600",
                )}
              >
                <XCircle className="h-4 w-4" /> Payment fails
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-ink-500">
              Success grants access rows and shows the confirmation screen with the Dashboard handoff. Failure keeps your cart
              intact and offers a retry path — exactly the behaviour the real gateway must produce.
            </p>
          </div>

          {error ? (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[12.5px] text-rose-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {error}{" "}
                <button type="button" onClick={() => void pay()} className="font-bold underline">
                  Retry payment
                </button>
              </span>
            </div>
          ) : null}
        </div>
      </div>

      <aside className="surface-card h-fit p-5 lg:sticky lg:top-24">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Order summary</p>
        <dl className="mt-3 space-y-2 text-[13px]">
          <div className="flex items-center justify-between">
            <dt className="text-ink-600">Subtotal</dt>
            <dd className="metric font-bold text-ink-900">{formatMoney(cart.totals.subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-ink-600">Discount</dt>
            <dd className="metric font-bold text-jade-600">− {formatMoney(cart.totals.discount)}</dd>
          </div>
          <div className="flex items-center justify-between border-t border-ink-100 pt-2">
            <dt className="text-[14px] font-extrabold text-ink-900">Final price</dt>
            <dd className="metric text-2xl font-black text-brand-700">{formatMoney(cart.totals.total)}</dd>
          </div>
        </dl>

        <div className="mt-4 rounded-xl bg-ink-50 px-3.5 py-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">Access duration</p>
          <ul className="mt-1.5 space-y-1">
            {cart.lines.map((line) => (
              <li key={line.id} className="flex items-center justify-between gap-2 text-[11.5px] text-ink-600">
                <span className="min-w-0 flex-1 truncate">{line.label}</span>
                <span className="metric shrink-0 font-bold text-ink-800">{line.accessDays} days</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[10.5px] leading-relaxed text-ink-400">
            Longest access: {Math.max(...cart.lines.map((l) => l.accessDays))} days · unlock mode{" "}
            {featureFlags.collectionUnlockMode}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void pay()}
          disabled={busy}
          className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-[15px] font-black text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
          {busy ? "Processing…" : `Pay ${formatMoney(cart.totals.total)}`}
        </button>

        <p className="mt-2 text-center text-[10.5px] leading-relaxed text-ink-400">
          Simulated gateway ({featureFlags.paymentGateway}) — no card is charged. Prices are recomputed server-side on every
          order.
        </p>

        <div className="mt-4 grid gap-2">
          <Link href="/packages" className="focus-ring text-center text-[12px] font-bold text-brand-700 hover:underline">
            Continue shopping
          </Link>
          <Link href="/refund" className="focus-ring text-center text-[12px] font-semibold text-ink-500 hover:underline">
            Refund policy
          </Link>
        </div>
        <ConfigTag label="[CONFIG] gateway & prices" className="mt-3 w-full justify-center" />

        <div className="mt-4">
          <InfoNote tone="jade">
            On success you will see a confirmation screen with a <strong>Start Preparation</strong> button — the handoff into the
            Student Dashboard.
          </InfoNote>
        </div>
      </aside>
    </div>
  );
}
