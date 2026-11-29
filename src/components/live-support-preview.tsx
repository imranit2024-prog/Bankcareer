"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calendar, Clock, Lock, MonitorPlay, Users, Zap } from "lucide-react";
import { liveClasses, quickSolutions } from "@/config/content.config";
import { cn } from "@/lib/cn";
import { Badge, ConfigTag } from "@/components/ui";
import { useAuth } from "@/components/auth-context";

/**
 * Live Classes & Quick Solutions — PREVIEW ONLY (FRD Page 7).
 * For a non-purchasing visitor, "Join" routes to Register/Purchase — never to a real
 * class link. All content below is placeholder/sample data.
 */
export function LiveClassesPreview() {
  const { hasActivePurchase, user } = useAuth();
  const gateHref = user ? "/packages" : "/register?next=/packages";

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {liveClasses.map((cls) => {
        const joinable = hasActivePurchase && cls.status !== "recorded";
        return (
          <article key={cls.id} className="lift surface-card flex flex-col overflow-hidden">
            <div className="relative h-28 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950">
              <div className="grid-lines absolute inset-0 opacity-70" />
              <div className="relative flex h-full flex-col justify-between p-4">
                <div className="flex items-center justify-between">
                  <Badge tone="light">
                    <MonitorPlay className="h-3 w-3" /> Sample live class
                  </Badge>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide",
                      cls.status === "recorded" ? "bg-ink-300/40 text-white" : cls.status === "open" ? "bg-jade-400 text-ink-950" : "bg-amber-glow text-ink-950",
                    )}
                  >
                    {cls.status}
                  </span>
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-200">{cls.exam}</p>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-[14px] font-extrabold leading-snug text-ink-900">{cls.topic}</h3>
              <p className="mt-0.5 text-[11.5px] text-ink-400">{cls.topicBn}</p>

              <div className="mt-3 grid gap-1.5 text-[12px] text-ink-600">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand-500" /> {cls.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand-500" /> {cls.time} · {cls.durationMins} min
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-brand-500" />
                  {cls.seatsLeft > 0 ? `${cls.seatsLeft} seats left` : "Recording only"}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-ink-50 p-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-100 text-[12px] font-black text-brand-700">
                  {cls.instructorInitials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-bold text-ink-800">{cls.instructor}</span>
                  <span className="block truncate text-[10.5px] text-ink-500">{cls.instructorRole}</span>
                </span>
                <ConfigTag label="photo placeholder" className="ml-auto" />
              </div>

              <div className="mt-4 flex items-center gap-2 pt-1">
                {joinable ? (
                  <Link
                    href="/dashboard"
                    className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-jade-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-jade-700"
                  >
                    Join via Dashboard <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <Link
                    href={gateHref}
                    className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    {cls.status === "recorded" ? "Register to watch" : user ? "Purchase to join" : "Register / Purchase to join"}
                  </Link>
                )}
              </div>
              <p className="mt-2 text-[10.5px] leading-relaxed text-ink-400">
                No real meeting link is exposed on the Public Website — joining happens inside the Student Dashboard after
                purchase.
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function QuickSolutionPreview() {
  const { hasActivePurchase, user } = useAuth();
  const [expanded, setExpanded] = useState(false);
  const gateHref = user ? "/packages" : "/register?next=/packages";
  const solution = quickSolutions[0];
  if (!solution) return null;

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 bg-ink-50 px-5 py-3">
        <p className="inline-flex items-center gap-2 text-[13px] font-extrabold text-ink-900">
          <Zap className="h-4 w-4 text-amber-glow" /> Quick Solutions — sample solved question
        </p>
        <Badge tone="jade">Typical response: {solution.answeredIn}</Badge>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-ink-500">
          <span className="rounded-md bg-brand-50 px-2 py-1 text-brand-700">{solution.exam}</span>
          <span className="rounded-md bg-ink-100 px-2 py-1">{solution.subject}</span>
          <span className="rounded-md bg-ink-100 px-2 py-1">Asked by {solution.askedBy}</span>
        </div>

        <p className="mt-3 text-[14px] font-bold leading-relaxed text-ink-900">{solution.question}</p>

        <div className="mt-3 rounded-2xl border border-jade-100 bg-jade-50/60 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-jade-700">Answer</p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-800">{solution.answer}</p>
        </div>

        <div className={cn("mt-3 grid transition-all duration-300", expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            <div className="rounded-2xl border border-ink-100 bg-white p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">Step-by-step explanation</p>
              <ol className="mt-2 space-y-1.5">
                {solution.explanation.map((line, i) => (
                  <li key={i} className="flex gap-2 text-[12.5px] leading-relaxed text-ink-700">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-brand-50 text-[10px] font-black text-brand-700">
                      {i + 1}
                    </span>
                    {line}
                  </li>
                ))}
              </ol>
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-ink-100 pt-3">
                {solution.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-ink-100 px-2.5 py-1 text-[11px] font-semibold text-ink-600">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {hasActivePurchase ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700"
            >
              {expanded ? "Hide full solution" : "View full solution"} <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-bold text-ink-700 hover:border-brand-300"
              >
                {expanded ? "Hide explanation" : "Peek at the explanation"}
              </button>
              <Link
                href={gateHref}
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700"
              >
                <Lock className="h-3.5 w-3.5" /> View full solution — {user ? "Purchase" : "Register / Purchase"}
              </Link>
            </>
          )}
          <Link href="/live-classes" className="focus-ring ml-auto text-[12.5px] font-bold text-brand-700 hover:text-brand-800">
            See the full preview page
          </Link>
        </div>

        {!expanded ? (
          <p className="mt-3 text-[11px] text-ink-400">
            Sample content only — the real solved-question database is a Dashboard feature and is out of scope for the Public
            Website.
          </p>
        ) : null}
      </div>
    </div>
  );
}
