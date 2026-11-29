"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronRight, Clock, Layers, ShoppingCart } from "lucide-react";
import { packagesForExam, type PackageType } from "@/config/packages.config";
import { getSubject } from "@/config/exams.config";
import { featureFlags } from "@/config/site.config";
import { formatMoney } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { Accordion } from "@/components/accordion";
import { Badge, ConfigTag, StatusPill } from "@/components/ui";
import { useCart } from "@/components/cart-context";
import type { AccessStatus } from "@/lib/types";

/**
 * Model B — per-subject + all-subjects "BA" bundle accordion (tsp.com.bd reference).
 * Each package card shows two price points side by side; expanding lists the subjects
 * included, each individually selectable for purchase.
 */
export function PackageModelB({
  examId,
  statusBySubject = {},
  statusByPackage = {},
  defaultOpen = true,
}: {
  examId: string;
  statusBySubject?: Record<string, AccessStatus>;
  statusByPackage?: Record<string, AccessStatus>;
  defaultOpen?: boolean;
}) {
  const packages = packagesForExam(examId);
  const cart = useCart();

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge tone="ink">
            <Layers className="h-3 w-3" /> Model B · Per-subject + BA bundle
          </Badge>
          <span className="text-[11px] text-ink-400">
            “{featureFlags.baLabelMeaning}” — BA = all subjects of the exam in one payment.
          </span>
        </div>
        <ConfigTag label="[CONFIG] prices, durations, subjects" />
      </div>

      <Accordion
        defaultOpenId={defaultOpen ? packages[0]?.id ?? null : null}
        items={packages.map((pkg) => ({
          id: pkg.id,
          title: pkg.title,
          subtitle: `${pkg.summary} · ${pkg.nameBn}`,
          meta: <PricePoints pkg={pkg} />,
          content: (
            <PackageBody
              pkg={pkg}
              statusBySubject={statusBySubject}
              status={statusByPackage[pkg.id] ?? "none"}
              inCartIds={cart.ids}
              onAdd={(ids) => cart.add(ids)}
            />
          ),
        }))}
      />
    </div>
  );
}

function PricePoints({ pkg }: { pkg: PackageType }) {
  return (
    <span className="flex items-stretch gap-2">
      <span className="rounded-xl border border-ink-200 bg-white px-2.5 py-1.5 text-right">
        <span className="metric block text-[15px] font-black leading-none text-ink-900">
          {formatMoney(pkg.perSubjectPrice)}
        </span>
        <span className="mt-0.5 block text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink-400">per subject</span>
      </span>
      <span className="rounded-xl border border-brand-200 bg-brand-50 px-2.5 py-1.5 text-right">
        <span className="metric block text-[15px] font-black leading-none text-brand-700">
          {formatMoney(pkg.bundlePrice)}
        </span>
        <span className="mt-0.5 block text-[9.5px] font-bold uppercase tracking-[0.1em] text-brand-500">
          {pkg.bundleLabel} bundle
        </span>
      </span>
      <span className="hidden items-center gap-1 rounded-xl bg-ink-100 px-2.5 text-[11px] font-bold text-ink-600 sm:flex">
        <Clock className="h-3.5 w-3.5" />
        {pkg.accessDays}d
      </span>
    </span>
  );
}

function PackageBody({
  pkg,
  statusBySubject,
  status,
  inCartIds,
  onAdd,
}: {
  pkg: PackageType;
  statusBySubject: Record<string, AccessStatus>;
  status: AccessStatus;
  inCartIds: string[];
  onAdd: (ids: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const baLineId = `pkg:${pkg.id}:ba`;
  const baInCart = inCartIds.includes(baLineId);

  const toggle = (subjectId: string) =>
    setSelected((prev) => (prev.includes(subjectId) ? prev.filter((x) => x !== subjectId) : [...prev, subjectId]));

  const selectedTotal = selected.length * pkg.perSubjectPrice;
  const perSubjectSaving = pkg.bundlePrice - pkg.subjectIds.length * pkg.perSubjectPrice;

  const subjectLineIds = useMemo(() => selected.map((s) => `pkg:${pkg.id}:subj:${s}`), [pkg.id, selected]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <StatusPill status={status} />
        <span className="inline-flex items-center gap-1 rounded-lg bg-ink-100 px-2 py-1 text-[11px] font-bold text-ink-600">
          <Clock className="h-3 w-3" /> {pkg.accessDays}-day access
        </span>
        <span className="text-[11px] font-semibold text-ink-500">{pkg.subjectIds.length} subjects included</span>
        <Link
          href={`/packages/${pkg.id}`}
          className="focus-ring ml-auto inline-flex items-center gap-1 text-[12px] font-bold text-brand-700 hover:text-brand-800"
        >
          Package details page <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {pkg.includes.map((item) => (
          <span key={item} className="inline-flex items-center gap-1 rounded-full bg-jade-50 px-2.5 py-1 text-[11px] font-semibold text-jade-700">
            <Check className="h-3 w-3" /> {item}
          </span>
        ))}
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-ink-100 bg-ink-50/60 p-3">
          <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
            Subjects included — select any to buy individually
          </p>
          <div className="grid max-h-72 gap-1.5 overflow-y-auto pr-1 thin-scroll sm:grid-cols-2">
            {pkg.groupedSubjects.map((group) => (
              <div key={group.partId} className="sm:col-span-2">
                <p className="px-1 pt-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-600">{group.partName}</p>
                <div className="mt-1 grid gap-1.5 sm:grid-cols-2">
                  {group.subjectIds.map((subjectId) => {
                    const subject = getSubject(subjectId);
                    if (!subject) return null;
                    const subjectStatus = statusBySubject[subjectId] ?? "none";
                    const checked = selected.includes(subjectId);
                    return (
                      <button
                        key={subjectId}
                        type="button"
                        onClick={() => toggle(subjectId)}
                        aria-pressed={checked}
                        className={cn(
                          "focus-ring flex items-center gap-2 rounded-xl border bg-white px-3 py-2 text-left transition",
                          checked ? "border-brand-400 ring-1 ring-brand-200" : "border-ink-200 hover:border-brand-200",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-4 w-4 shrink-0 place-items-center rounded border",
                            checked ? "border-brand-600 bg-brand-600 text-white" : "border-ink-300 bg-white",
                          )}
                        >
                          {checked ? <Check className="h-3 w-3" /> : null}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12.5px] font-bold text-ink-900">
                            {subject.name}
                            <span className="ml-1.5 text-[11px] font-medium text-ink-400">{subject.nameBn}</span>
                          </span>
                          <span className="block text-[10.5px] text-ink-500">
                            {formatMoney(pkg.perSubjectPrice)} · {subject.previewAvailable ? "Free preview available" : "No preview"}
                          </span>
                        </span>
                        {subjectStatus !== "none" ? (
                          <span
                            className={cn(
                              "shrink-0 rounded-md px-1.5 py-0.5 text-[9.5px] font-black uppercase",
                              subjectStatus === "purchased" ? "bg-jade-50 text-jade-700" : "bg-rose-50 text-rose-600",
                            )}
                          >
                            {subjectStatus}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-600">
              {pkg.bundleLabel} — all subjects bundle
            </p>
            <p className="metric mt-1 text-2xl font-black text-brand-800">{formatMoney(pkg.bundlePrice)}</p>
            <p className="mt-0.5 text-[11.5px] text-ink-600">
              {pkg.subjectIds.length} subjects · {pkg.accessDays}-day access ·{" "}
              {perSubjectSaving > 0 ? (
                <>
                  saves <span className="metric font-bold text-jade-700">{formatMoney(perSubjectSaving)}</span> vs. buying each
                </>
              ) : (
                "one payment"
              )}
            </p>
            <button
              type="button"
              onClick={() => (baInCart ? onAdd([]) : onAdd([baLineId]))}
              disabled={baInCart}
              className={cn(
                "focus-ring mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition",
                baInCart ? "bg-jade-100 text-jade-700" : "bg-brand-700 text-white hover:bg-brand-800",
              )}
            >
              {baInCart ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
              {baInCart ? "BA bundle in cart" : `Add ${pkg.bundleLabel} bundle`}
            </button>
          </div>

          <div className="rounded-2xl border border-ink-100 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">Per-subject selection</p>
            <p className="metric mt-1 text-2xl font-black text-ink-900">{formatMoney(selectedTotal)}</p>
            <p className="mt-0.5 text-[11.5px] text-ink-600">
              {selected.length} subject{selected.length === 1 ? "" : "s"} × {formatMoney(pkg.perSubjectPrice)} ·{" "}
              {pkg.accessDays}-day access each
            </p>
            <button
              type="button"
              onClick={() => onAdd(subjectLineIds)}
              disabled={selected.length === 0}
              className="focus-ring mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-ink-300 bg-white px-4 py-2.5 text-[13px] font-bold text-ink-800 transition hover:border-brand-400 hover:text-brand-700 disabled:opacity-45"
            >
              <PlusIcon /> Add selected to cart
            </button>
            {selected.length > 0 && selectedTotal > pkg.bundlePrice ? (
              <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-800">
                The {pkg.bundleLabel} bundle is cheaper — {formatMoney(pkg.bundlePrice)} for all {pkg.subjectIds.length} subjects.
              </p>
            ) : null}
          </div>

          <Link
            href={`/packages/${pkg.id}`}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold text-brand-700 hover:bg-brand-50"
          >
            Full package details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function PlusIcon() {
  return <ShoppingCart className="h-4 w-4" />;
}
