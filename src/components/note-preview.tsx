"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, BookOpen, Check, Copy, Download, Eye, Lock, Printer, ShieldCheck } from "lucide-react";
import type { NoteDocument } from "@/lib/notes";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/catalog";
import { combinedCollection } from "@/config/packages.config";
import { Badge, InfoNote } from "@/components/ui";
import type { AccessStatus } from "@/lib/types";
import { useCart } from "@/components/cart-context";

/**
 * Free Trial / Content Preview (FRD Page 5).
 * Renders the first 10% of a subject's content measured by CONTENT SECTION, then stops.
 * Watermarked, and the UI deliberately offers no copy / download / print affordances.
 */
export function NotePreview({ doc, status }: { doc: NoteDocument; status: AccessStatus }) {
  const unlocked = status === "purchased";
  const visible = unlocked ? doc.sections : doc.sections.filter((s) => s.isPreview);
  const [readPct, setReadPct] = useState(0);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cart = useCart();
  const collectionLine = `col:${combinedCollection.id}`;

  useEffect(() => {
    const onScroll = () => {
      const node = wrapRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return setReadPct(100);
      const done = Math.min(Math.max(-rect.top, 0), total);
      setReadPct(Math.round((done / total) * 100));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const previewPercent = Math.round((doc.previewSections / doc.totalSections) * 100);

  return (
    <div>
      <div className="sticky top-[68px] z-30 -mx-4 mb-6 border-b border-ink-100 bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-900 text-white">
            <BookOpen className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-extrabold text-ink-900">
              {doc.subjectName} <span className="font-medium text-ink-400">· {doc.subjectNameBn}</span>
            </p>
            <p className="truncate text-[11px] font-semibold text-ink-500">
              {doc.examName} · {doc.partName} · {doc.totalSections} content sections
            </p>
          </div>
          <div className="w-full sm:w-56">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className={cn(unlocked ? "text-jade-700" : "text-brand-700")}>
                {unlocked ? "Full access unlocked" : `Free preview — ${doc.previewPercent}%`}
              </span>
              <span className="metric text-ink-400">
                {unlocked ? `${doc.totalSections}/${doc.totalSections}` : `${doc.previewSections}/${doc.totalSections}`} sections
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100">
              <div
                className={cn("h-full rounded-full transition-all duration-500", unlocked ? "bg-jade-500" : "bg-brand-600")}
                style={{ width: `${unlocked ? 100 : Math.min(100, previewPercent)}%` }}
              />
            </div>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-400">
              Reading progress {readPct}% · measured in {doc.previewUnit}
            </p>
          </div>
        </div>
      </div>

      <div
        ref={wrapRef}
        className={cn("preview-surface protected-content relative rounded-2xl border border-ink-100 bg-white p-5 sm:p-7", !unlocked && "print-block")}
        onContextMenu={(e) => e.preventDefault()}
        onCopy={(e) => e.preventDefault()}
      >
        <div className="watermark-layer" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="watermark-text"
              style={{ top: `${i * 210 + 40}px`, left: `${(i % 2) * 120 - 40}px` }}
            >
              {doc.watermark}
            </span>
          ))}
        </div>

        <div className="relative z-10 space-y-6">
          {visible.map((section) => (
            <article key={section.id} className="rounded-2xl border border-ink-100 bg-white/85 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="metric rounded-lg bg-brand-900 px-2 py-1 text-[11px] font-black text-white">
                  {String(section.index).padStart(2, "0")}
                </span>
                <h3 className="text-[15px] font-extrabold leading-tight text-ink-900">{section.title}</h3>
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-jade-50 px-2 py-0.5 text-[10px] font-bold text-jade-700">
                  <Eye className="h-3 w-3" /> {unlocked ? "Unlocked" : "Free preview"}
                </span>
              </div>
              <div className="mt-3 space-y-2.5">
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="text-[13.5px] leading-relaxed text-ink-700">
                    {para}
                  </p>
                ))}
              </div>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-3">
                {section.keyPoints.map((point) => (
                  <li key={point} className="flex gap-1.5 rounded-lg bg-ink-50 px-2.5 py-2 text-[11.5px] leading-snug text-ink-600">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-brand-500" />
                    {point}
                  </li>
                ))}
              </ul>
              {section.callout ? (
                <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] font-semibold text-amber-900">
                  {section.callout}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      {!unlocked ? (
        <div className="mt-6 overflow-hidden rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-950 to-brand-800 text-white">
          <div className="grid-lines px-6 py-8 sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
              <div className="flex-1">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em]">
                  <Lock className="h-3.5 w-3.5" /> Premium content locked
                </span>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                  You have read the free {doc.previewPercent}% — {doc.totalSections - doc.previewSections} sections remain
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-100/85">
                  Unlock {doc.subjectName} and every other published subject with the Complete Notes Collection: all three note
                  tiers, matched MCQ sets, live classes and unlimited advanced search inside the Student Dashboard.
                </p>
                <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                  {[
                    `${doc.totalSections - doc.previewSections} locked sections in this subject`,
                    "Watermark removed after purchase",
                    "Matched MCQ sets + live classes",
                    "Unlimited question search in the Dashboard",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[12.5px] text-brand-50">
                      <Check className="h-3.5 w-3.5 shrink-0 text-jade-200" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-full shrink-0 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur lg:w-80">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-200">Unlock complete notes</p>
                <p className="metric mt-1 text-3xl font-black text-white">{formatMoney(combinedCollection.price)}</p>
                <p className="mt-0.5 text-[11.5px] text-brand-100/80">
                  {combinedCollection.subtitle} · up to {combinedCollection.accessDays}-day access
                </p>
                <div className="mt-4 grid gap-2">
                  <Link
                    href="/packages"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-amber-glow px-4 py-3 text-[13px] font-black text-ink-950 transition hover:brightness-105"
                  >
                    Purchase Complete Collection <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => cart.add(collectionLine)}
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-white/20"
                  >
                    {cart.has(collectionLine) ? <Check className="h-4 w-4" /> : null}
                    {cart.has(collectionLine) ? "Added to cart" : "Add to cart & compare options"}
                  </button>
                  <Link
                    href={`/exams/${doc.examId}?view=packages`}
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold text-brand-100 hover:text-white"
                  >
                    Browse this exam&apos;s packages
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center rounded-2xl border border-jade-200 bg-jade-50 px-5 py-4">
          <div>
            <p className="inline-flex items-center gap-2 text-[13px] font-extrabold text-jade-700">
              <ShieldCheck className="h-4 w-4" /> Full access active for this subject
            </p>
            <p className="mt-1 text-[12.5px] text-jade-700/85">
              Real note reading, bookmarking and MCQ practice happen in the Student Dashboard — this page is the public preview
              surface. Your access is shown here as the handoff point.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-jade-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-jade-700"
          >
            Go to Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-ink-400">
        <span className="inline-flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5" /> Preview text is placeholder content pending the client syllabus.
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Copy className="h-3.5 w-3.5 text-rose-400 line-through" />
          <Download className="h-3.5 w-3.5 text-rose-400 line-through" />
          <Printer className="h-3.5 w-3.5 text-rose-400 line-through" />
          Copy, download and print controls are intentionally not offered.
        </span>
      </div>

      {status === "expired" ? (
        <div className="mt-4">
          <InfoNote tone="amber">
            <strong>Access expired.</strong> This subject has returned to preview-only. Renew from the Notes Collection page to
            restore full access — your previous progress is preserved in the Student Dashboard.
          </InfoNote>
        </div>
      ) : null}

      <div className="mt-4">
        <Badge tone="ink">Preview unit: {doc.previewUnit} · {doc.previewPercent}% of {doc.totalSections} sections</Badge>
      </div>
    </div>
  );
}
