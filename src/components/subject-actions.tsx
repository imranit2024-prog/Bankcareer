"use client";

import Link from "next/link";
import { ArrowRight, Check, Eye, ShoppingCart, Tags } from "lucide-react";
import { packagesForExam } from "@/config/packages.config";
import { formatMoney } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { useCart } from "@/components/cart-context";
import type { AccessStatus } from "@/lib/types";

/** Add/Buy + Preview + Package Options actions for a subject row (Exam Category page). */
export function SubjectActions({
  subjectId,
  examId,
  previewAvailable,
  status,
}: {
  subjectId: string;
  examId: string;
  previewAvailable: boolean;
  status: AccessStatus;
}) {
  const cart = useCart();
  const primaryPackage = packagesForExam(examId)[0];
  const lineId = primaryPackage ? `pkg:${primaryPackage.id}:subj:${subjectId}` : null;
  const inCart = lineId ? cart.has(lineId) : false;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {previewAvailable ? (
        <Link
          href={`/preview/${subjectId}`}
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3 py-2 text-[12px] font-bold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
        >
          <Eye className="h-3.5 w-3.5" /> Preview 10%
        </Link>
      ) : (
        <span className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-dashed border-ink-200 px-3 py-2 text-[12px] font-semibold text-ink-400">
          <Eye className="h-3.5 w-3.5" /> No preview
        </span>
      )}

      <Link
        href={`/exams/${examId}?view=packages`}
        className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3 py-2 text-[12px] font-bold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
      >
        <Tags className="h-3.5 w-3.5" /> Package options
      </Link>

      {status === "purchased" ? (
        <Link
          href="/dashboard"
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-jade-500 px-3 py-2 text-[12px] font-bold text-white transition hover:bg-jade-600"
        >
          <Check className="h-3.5 w-3.5" /> Open in Dashboard
        </Link>
      ) : lineId && primaryPackage ? (
        <button
          type="button"
          onClick={() => (inCart ? cart.remove(lineId) : cart.add(lineId))}
          className={cn(
            "focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-bold transition",
            inCart ? "bg-jade-100 text-jade-700" : "bg-brand-600 text-white hover:bg-brand-700",
            status === "expired" && !inCart && "bg-amber-glow text-ink-950 hover:brightness-105",
          )}
        >
          {inCart ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
          {inCart ? "In cart" : status === "expired" ? `Renew · ${formatMoney(primaryPackage.perSubjectPrice)}` : `Buy · ${formatMoney(primaryPackage.perSubjectPrice)}`}
        </button>
      ) : null}

      {status === "expired" ? (
        <Link
          href="/packages"
          className="focus-ring inline-flex items-center gap-1 text-[12px] font-bold text-rose-600 hover:underline"
        >
          Renew access <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      ) : null}
    </div>
  );
}
