"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, RotateCcw, Timer, TrendingUp, XCircle } from "lucide-react";
import { mcqDemo } from "@/config/content.config";
import { cn } from "@/lib/cn";
import { Badge, ConfigTag } from "@/components/ui";

/**
 * "Test Your Preparation" — static demo of the MCQ flow plus a sample
 * result / improvement screen. Illustrative numbers only, clearly not live data.
 */
export function McqDemo() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(mcqDemo.questions.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = mcqDemo.questions[index];
  if (!question) return null;
  const selected = answers[index];
  const score = answers.reduce<number>((sum, a, i) => sum + (a !== null && a === mcqDemo.questions[i]?.correctIndex ? 1 : 0), 0);

  const reset = () => {
    setStarted(false);
    setIndex(0);
    setAnswers(mcqDemo.questions.map(() => null));
    setRevealed(false);
    setFinished(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      <div className="surface-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 bg-ink-50 px-5 py-3">
          <div>
            <p className="text-[13px] font-extrabold text-ink-900">{mcqDemo.title}</p>
            <p className="text-[11px] text-ink-500">
              {mcqDemo.exam} · {mcqDemo.questions.length} questions · {mcqDemo.timeLimitMins}-minute demo timer
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge tone="ink">
              <Timer className="h-3 w-3" /> {mcqDemo.timeLimitMins}:00
            </Badge>
            <ConfigTag label="static demo" />
          </div>
        </div>

        <div className="p-5">
          {!started ? (
            <div className="py-6 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-ink-900">Try the MCQ flow</h3>
              <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-500">
                This is a static demonstration of how a practice test feels: one question at a time, an instant explanation, then
                a result and improvement screen. Real test-taking lives in the Student Dashboard.
              </p>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="focus-ring mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
              >
                Start demo test <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : finished ? (
            <div className="py-2">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Sample result screen</p>
                  <h3 className="mt-1 text-xl font-extrabold text-ink-900">
                    You scored{" "}
                    <span className="metric text-brand-700">
                      {score}/{mcqDemo.questions.length}
                    </span>
                  </h3>
                </div>
                <div className="text-right">
                  <p className="metric text-4xl font-black text-jade-600">
                    {Math.round((score / mcqDemo.questions.length) * 100)}%
                  </p>
                  <p className="text-[11px] font-semibold text-ink-400">accuracy (illustrative)</p>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                {mcqDemo.resultSample.sectionWise.map((row) => (
                  <div key={row.section} className="rounded-xl border border-ink-100 bg-white px-3 py-2.5">
                    <div className="flex items-center justify-between text-[12px] font-bold text-ink-700">
                      <span>{row.section}</span>
                      <span className="metric">
                        {row.correct}/{row.total} · {row.percent}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink-100">
                      <div
                        className={cn("h-full rounded-full", row.percent >= 70 ? "bg-jade-500" : row.percent >= 40 ? "bg-amber-glow" : "bg-rose-500")}
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {[
                  { label: "Time taken", value: mcqDemo.resultSample.timeTaken },
                  { label: "Trend", value: mcqDemo.resultSample.accuracyTrend },
                  { label: "Weakest area", value: mcqDemo.resultSample.weakestSection },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-ink-50 px-3 py-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-400">{item.label}</p>
                    <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-ink-800">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3">
                <p className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-brand-800">
                  <TrendingUp className="h-3.5 w-3.5" /> Suggested improvement plan
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-brand-900/80">{mcqDemo.resultSample.recommendation}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-bold text-ink-700 hover:border-brand-300"
                >
                  <RotateCcw className="h-4 w-4" /> Retake demo
                </button>
                <Link
                  href="/packages"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700"
                >
                  Unlock real MCQ sets <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
                  Question {index + 1} of {mcqDemo.questions.length}
                </p>
                <div className="flex gap-1">
                  {mcqDemo.questions.map((q, i) => (
                    <span
                      key={q.id}
                      className={cn(
                        "h-1.5 w-8 rounded-full",
                        i === index ? "bg-brand-600" : answers[i] !== null ? "bg-jade-400" : "bg-ink-200",
                      )}
                    />
                  ))}
                </div>
              </div>

              <h3 className="mt-3 text-[15px] font-bold leading-relaxed text-ink-900">{question.text}</h3>

              <div className="mt-4 grid gap-2">
                {question.options.map((option, i) => {
                  const isCorrect = i === question.correctIndex;
                  const isSelected = selected === i;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={revealed}
                      onClick={() => {
                        setAnswers((prev) => prev.map((v, idx) => (idx === index ? i : v)));
                        setRevealed(true);
                      }}
                      className={cn(
                        "focus-ring flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-[13.5px] font-semibold transition",
                        revealed && isCorrect
                          ? "border-jade-300 bg-jade-50 text-jade-800"
                          : revealed && isSelected
                            ? "border-rose-300 bg-rose-50 text-rose-700"
                            : isSelected
                              ? "border-brand-400 bg-brand-50 text-brand-800"
                              : "border-ink-200 bg-white text-ink-700 hover:border-brand-200",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-6 w-6 shrink-0 place-items-center rounded-lg border text-[11px] font-black",
                          revealed && isCorrect
                            ? "border-jade-400 bg-jade-500 text-white"
                            : revealed && isSelected
                              ? "border-rose-400 bg-rose-500 text-white"
                              : "border-ink-200 bg-ink-50 text-ink-600",
                        )}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                      {revealed && isCorrect ? <CheckCircle2 className="ml-auto h-4 w-4 text-jade-600" /> : null}
                      {revealed && isSelected && !isCorrect ? <XCircle className="ml-auto h-4 w-4 text-rose-500" /> : null}
                    </button>
                  );
                })}
              </div>

              {revealed ? (
                <div className="mt-4 rounded-xl border border-ink-100 bg-ink-50 px-4 py-3">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">
                    <Check className="h-3.5 w-3.5 text-jade-600" /> Explanation
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-ink-700">{question.explanation}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {question.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white px-2 py-0.5 text-[10.5px] font-semibold text-ink-500">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => {
                    setIndex((i) => Math.max(0, i - 1));
                    setRevealed(answers[Math.max(0, index - 1)] !== null);
                  }}
                  className="focus-ring rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-bold text-ink-700 disabled:opacity-40"
                >
                  Previous
                </button>
                {index < mcqDemo.questions.length - 1 ? (
                  <button
                    type="button"
                    disabled={!revealed}
                    onClick={() => {
                      const next = index + 1;
                      setIndex(next);
                      setRevealed(answers[next] !== null);
                    }}
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700 disabled:opacity-45"
                  >
                    Next question <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!revealed}
                    onClick={() => setFinished(true)}
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-jade-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-jade-700 disabled:opacity-45"
                  >
                    See result <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <span className="ml-auto text-[11px] text-ink-400">
                  Score so far: <span className="metric font-bold text-ink-700">{score}</span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <aside className="surface-card h-fit p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">What the real flow adds</p>
        <ul className="mt-3 space-y-2.5">
          {[
            "Timed sets mapped section-by-section to the notes you just read",
            "Negative-marking rules per exam (configurable)",
            "Section-wise accuracy, time-per-question and trend versus your last attempt",
            "Automatic re-queue of every question you got wrong",
            "Learning history stored in the Student Dashboard",
          ].map((item) => (
            <li key={item} className="flex gap-2 text-[12.5px] leading-snug text-ink-700">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jade-500" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11.5px] leading-relaxed text-amber-900">
          Illustrative numbers only — this demo does not read or write live attempt data. Real MCQ test-taking is a Student
          Dashboard feature and is out of scope for the Public Website.
        </div>
        <Link
          href="/dashboard"
          className="focus-ring mt-4 inline-flex items-center gap-2 text-[12.5px] font-bold text-brand-700 hover:text-brand-800"
        >
          See the Dashboard handoff placeholder <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </aside>
    </div>
  );
}
