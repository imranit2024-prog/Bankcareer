"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Clock, Plus, ShoppingCart, Star } from "lucide-react";
import { combinedCollection, getTier, noteTiers } from "@/config/packages.config";
import { featureFlags } from "@/config/site.config";
import { formatMoney } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { Badge, ConfigTag, StatusPill } from "@/components/ui";
import { useCart } from "@/components/cart-context";
import type { AccessStatus } from "@/lib/types";

/**
 * Model A — Combined bundle ("Complete Notes Collection").
 * Default state: title + the three note names + CTA.
 * Hover (desktop) / tap (mobile) reveals each note's description, duration and benefits.
 * Clicking through opens the Package Details page.
 */
export function PackageModelA({
  status = "none",
  compact = false,
}: {
  status?: AccessStatus;
  compact?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [tapped, setTapped] = useState(false);
  const cart = useCart();
  const lineId = `col:${combinedCollection.id}`;
  const inCart = cart.has(lineId);
  const revealed = expanded || tapped;
  const savings = combinedCollection.compareAtPrice - combinedCollection.price;

  return (
    <article
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={cn(
        "lift surface-card relative overflow-hidden",
        revealed && "border-brand-300 ring-1 ring-brand-100",
      )}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-50 blur-2xl" />

      <div className="relative p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">
                <Star className="h-3 w-3" /> Model A · Combined bundle
              </Badge>
              {status !== "none" ? <StatusPill status={status} /> : null}
            </div>
            <h3 className="mt-2.5 text-xl font-extrabold tracking-tight text-ink-950 sm:text-2xl">
              {combinedCollection.title}
            </h3>
            <p className="mt-1 text-[13px] font-medium text-ink-500">{combinedCollection.nameBn}</p>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-ink-600">{combinedCollection.subtitle}</p>
          </div>

          <div className="text-right">
            <p className="metric text-3xl font-black text-brand-700">{formatMoney(combinedCollection.price)}</p>
            <p className="metric text-[13px] font-semibold text-ink-400 line-through">
              {formatMoney(combinedCollection.compareAtPrice)}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-jade-50 px-2 py-0.5 text-[11px] font-bold text-jade-700">
              Save {formatMoney(savings)}
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {combinedCollection.tierIds.map((tierId) => {
            const tier = getTier(tierId);
            if (!tier) return null;
            return (
              <div
                key={tier.id}
                className={cn(
                  "rounded-2xl border border-ink-100 bg-ink-50/60 p-4 transition",
                  revealed && "border-brand-100 bg-white",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-extrabold leading-tight text-ink-900">{tier.name}</p>
                  <span className="metric inline-flex shrink-0 items-center gap-1 rounded-lg bg-brand-900 px-2 py-1 text-[11px] font-black text-white">
                    <Clock className="h-3 w-3" />
                    {tier.durationDays}d
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-ink-500">{tier.nameBn}</p>

                <div
                  className={cn(
                    "grid transition-all duration-300",
                    revealed ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-[12px] leading-relaxed text-ink-600">{tier.description}</p>
                    <ul className="mt-2 space-y-1">
                      {tier.benefits.map((benefit) => (
                        <li key={benefit} className="flex gap-1.5 text-[11.5px] leading-snug text-ink-600">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-jade-500" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 rounded-lg bg-brand-50 px-2 py-1 text-[11px] font-semibold text-brand-700">
                      Best for: {tier.bestFor}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 text-[11px] text-ink-400">
          <span className="inline-flex items-center gap-1.5">
            <span className={cn("h-1.5 w-1.5 rounded-full bg-brand-500", !revealed && "pulse-soft")} />
            {revealed ? "Showing note details" : "Hover (desktop) or tap “Details” (mobile) to reveal each note"}
          </span>
          <ConfigTag label="[CONFIG] working titles & prices" />
        </div>

        {!compact ? (
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-ink-100 pt-5">
            <Link
              href={`/packages/${combinedCollection.id}`}
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-brand-700"
            >
              View package details <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => (inCart ? cart.remove(lineId) : cart.add(lineId))}
              className={cn(
                "focus-ring inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[13px] font-bold transition",
                inCart
                  ? "border-jade-200 bg-jade-50 text-jade-700"
                  : "border-ink-200 bg-white text-ink-800 hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {inCart ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
              {inCart ? "Added to cart" : `Add · ${formatMoney(combinedCollection.price)}`}
            </button>
            <button
              type="button"
              onClick={() => setTapped((v) => !v)}
              className="focus-ring inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-ink-600 hover:bg-ink-100 sm:hidden"
            >
              <Plus className={cn("h-4 w-4 transition-transform", tapped && "rotate-45")} />
              {tapped ? "Hide details" : "Details"}
            </button>
            {status === "purchased" ? (
              <Link
                href="/dashboard"
                className="focus-ring ml-auto inline-flex items-center gap-2 text-[13px] font-bold text-jade-700 hover:underline"
              >
                Go to Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        ) : null}

        <p className="mt-3 text-[11px] leading-relaxed text-ink-400">
          {noteTiers.length} note tiers · all subjects across JAIBB, AIBB, DIB1 & DIB2 · unlock mode:{" "}
          <span className="font-semibold text-ink-600">
            {featureFlags.collectionUnlockMode === "unlock-together"
              ? "unlock together, each note runs its own countdown"
              : "independent unlock per note"}
          </span>
        </p>
      </div>
    </article>
  );
}
