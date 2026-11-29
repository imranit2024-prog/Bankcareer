"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  Filter,
  Lock,
  Search,
  SearchX,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  FILTER_ORDER,
  optionsFor,
  popularSearches,
  searchQuestions,
  type FilterKey,
  type FilterState,
  type SampleQuestion,
} from "@/config/search.config";
import { featureFlags } from "@/config/site.config";
import { cn } from "@/lib/cn";
import type { Meter } from "@/components/auth-context";
import { useAuth } from "@/components/auth-context";

type Mode = "open" | "category";
type Status = "idle" | "loading" | "success" | "empty" | "error" | "limit" | "unauthenticated-error";

export function SearchWidget({
  variant = "hero",
  autoFocus = false,
}: {
  variant?: "hero" | "page";
  autoFocus?: boolean;
}) {
  const { meter: authMeter, consumeSearch, user } = useAuth();
  const [meter, setMeter] = useState<Meter | null>(authMeter);
  const [mode, setMode] = useState<Mode>("open");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [results, setResults] = useState<SampleQuestion[]>([]);
  const [cursor, setCursor] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(variant === "page");

  useEffect(() => setMeter(authMeter), [authMeter]);

  const setFilter = (key: FilterKey, value: string) => {
    setFilters((prev) => {
      const next: FilterState = { ...prev, [key]: value };
      const index = FILTER_ORDER.findIndex((f) => f.key === key);
      // Cascading: clear every filter that comes after the one just changed.
      for (const later of FILTER_ORDER.slice(index + 1)) delete next[later.key];
      return next;
    });
    setStatus("idle");
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const runSearch = useCallback(() => {
    if (mode === "open" && !query.trim()) {
      setStatus("error");
      setMessage("Type a keyword, question number or topic to search.");
      return;
    }
    if (mode === "category" && activeFilterCount === 0) {
      setStatus("error");
      setMessage("Select at least one filter — for example Level, then Subject.");
      return;
    }

    setStatus("loading");
    setMessage("");
    setResults([]);
    setCursor(0);

    const outcome = consumeSearch();
    setMeter(outcome.meter);
    if (!outcome.allowed) {
      setStatus("limit");
      setMessage(`You have used all ${outcome.meter.limit} free searches.`);
      return;
    }

    const found = searchQuestions({
      query: mode === "open" ? query : "",
      filters: mode === "category" ? filters : {},
    });
    if (found.length === 0) {
      setResults([]);
      setStatus("empty");
      setMessage("No question matched that combination.");
      return;
    }
    setResults(found);
    setStatus("success");
  }, [activeFilterCount, consumeSearch, filters, mode, query]);

  const current = results[cursor] ?? null;

  const remaining = meter?.remaining ?? featureFlags.freeSearchLimit;
  const exhausted = meter?.exhausted ?? false;

  const counterLabel = useMemo(() => {
    if (!meter) return `${featureFlags.freeSearchLimit} Free Searches Available`;
    if (meter.exhausted) return `Free searches used (${meter.used}/${meter.limit})`;
    return `${meter.remaining} Free Search${meter.remaining === 1 ? "" : "es"} Available`;
  }, [meter]);

  return (
    <div
      className={cn(
        "surface-card overflow-hidden",
        variant === "hero" && "border-white/15 shadow-[0_40px_90px_-40px_rgba(3,10,28,0.85)]",
      )}
    >
      <div className="flex flex-col gap-3 border-b border-ink-100 bg-gradient-to-r from-brand-50/80 via-white to-jade-50/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-900 text-white">
            <Search className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[13px] font-extrabold leading-tight text-ink-900">Advanced Question Search</p>
            <p className="text-[11px] text-ink-500">Open Search by keyword, or Category Search down to question number</p>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold",
            exhausted ? "border-amber-200 bg-amber-50 text-amber-900" : "border-jade-200 bg-jade-50 text-jade-700",
          )}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {counterLabel}
        </span>
      </div>

      <div className="px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          {(["open", "category"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setStatus("idle");
                setFiltersOpen(m === "category" ? true : filtersOpen);
              }}
              className={cn(
                "focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-bold transition",
                mode === m ? "bg-brand-900 text-white" : "bg-ink-100 text-ink-600 hover:bg-ink-200",
              )}
            >
              {m === "open" ? <Search className="h-3.5 w-3.5" /> : <SlidersHorizontal className="h-3.5 w-3.5" />}
              {m === "open" ? "Open Search" : "Category Search"}
            </button>
          ))}
          <span className="ml-auto text-[11px] text-ink-400">
            Teaser only — unlimited search unlocks in the Student Dashboard
          </span>
        </div>

        {mode === "open" ? (
          <div className="mt-4">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  value={query}
                  autoFocus={autoFocus}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setStatus("idle");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void runSearch();
                  }}
                  placeholder="Search a keyword, topic, tag or question number…"
                  aria-label="Search keywords"
                  className="focus-ring w-full rounded-xl border border-ink-200 bg-white py-3 pl-10 pr-4 text-sm text-ink-900 placeholder:text-ink-400"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => void runSearch()}
                disabled={status === "loading" || exhausted}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-700 disabled:opacity-55"
              >
                {status === "loading" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
                Get Answer
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Try:</span>
              {popularSearches().map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    setStatus("idle");
                  }}
                  className="rounded-full border border-ink-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              aria-expanded={filtersOpen}
              className="focus-ring flex w-full items-center justify-between rounded-xl border border-ink-200 bg-ink-50 px-3 py-2.5 text-[13px] font-bold text-ink-700 sm:hidden"
            >
              <span className="inline-flex items-center gap-2">
                <Filter className="h-4 w-4 text-brand-600" />
                Filters {activeFilterCount > 0 ? `(${activeFilterCount} selected)` : ""}
              </span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", filtersOpen && "rotate-180")} />
            </button>

            <div className={cn("mt-3 grid gap-3 sm:mt-0 sm:grid-cols-2 lg:grid-cols-4", !filtersOpen && "hidden sm:grid")}>
              {FILTER_ORDER.map((field) => {
                const options = optionsFor(field.key, filters);
                const value = filters[field.key] ?? "";
                return (
                  <label key={field.key} className="block">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">
                      {field.label}
                    </span>
                    <select
                      value={value}
                      onChange={(e) => setFilter(field.key, e.target.value)}
                      className="focus-ring w-full rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900"
                    >
                      <option value="">{field.placeholder}</option>
                      {options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void runSearch()}
                disabled={status === "loading" || exhausted}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-700 disabled:opacity-55"
              >
                {status === "loading" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
                Get Answer
                <ArrowRight className="h-4 w-4" />
              </button>
              {activeFilterCount > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setFilters({});
                    setStatus("idle");
                  }}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-xl border border-ink-200 px-3 py-3 text-[13px] font-semibold text-ink-600 hover:border-rose-200 hover:text-rose-600"
                >
                  <X className="h-4 w-4" />
                  Clear filters
                </button>
              ) : null}
              <span className="text-[11px] text-ink-400">
                Cascading: each list only shows options valid for the selection before it.
              </span>
            </div>
          </div>
        )}

        <div className="mt-5" aria-live="polite">
          {status === "loading" ? (
            <div className="space-y-2">
              <div className="skeleton h-4 w-2/3 rounded" />
              <div className="skeleton h-3 w-full rounded" />
              <div className="skeleton h-3 w-5/6 rounded" />
              <div className="skeleton h-24 w-full rounded-xl" />
              <p className="text-[11px] font-semibold text-ink-400">Searching the sample question bank…</p>
            </div>
          ) : null}

          {status === "error" ? (
            <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">Search could not be completed</p>
                <p className="mt-0.5 text-rose-700">{message}</p>
                <button type="button" onClick={() => void runSearch()} className="focus-ring mt-2 text-[13px] font-bold underline">
                  Retry search
                </button>
              </div>
            </div>
          ) : null}

          {status === "empty" ? (
            <div className="rounded-xl border border-dashed border-ink-200 bg-ink-50 px-4 py-6 text-center">
              <SearchX className="mx-auto h-6 w-6 text-ink-300" />
              <p className="mt-2 text-sm font-bold text-ink-800">No matching question found</p>
              <p className="mx-auto mt-1 max-w-md text-[13px] text-ink-500">
                {message} Try a broader keyword, remove a filter, or search by question number (for example “Q-11”).
              </p>
              <p className="mt-3 text-[11px] font-semibold text-ink-400">
                This search used 1 of your {featureFlags.freeSearchLimit} free searches.
              </p>
            </div>
          ) : null}

          {status === "limit" ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-glow text-ink-950">
                  <Lock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink-900">Free search limit reached</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                    {message} Unlimited advanced search — the full question bank with explanations — is included with any
                    purchase and lives in the Student Dashboard.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      href="/packages"
                      className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-700"
                    >
                      View packages & pricing
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={user ? "/checkout" : "/register"}
                      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-ink-300 bg-white px-4 py-2.5 text-[13px] font-bold text-ink-800 hover:border-brand-300"
                    >
                      {user ? "Go to cart" : "Create free account"}
                    </Link>
                  </div>
                  <p className="mt-2 text-[11px] text-ink-400">
                    Counted per {featureFlags.freeSearchScope === "account" ? "account" : "visitor session"} · limit{" "}
                    {featureFlags.freeSearchLimit} · [CONFIG]
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {status === "success" && current ? (
            <div className="rise">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 pb-3">
                <p className="text-[13px] font-bold text-ink-900">
                  {results.length} question{results.length === 1 ? "" : "s"} found · showing {cursor + 1} of {results.length}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCursor((c) => Math.max(0, c - 1))}
                    disabled={cursor === 0}
                    className="focus-ring inline-flex items-center gap-1 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[12px] font-bold text-ink-700 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setCursor((c) => Math.min(results.length - 1, c + 1))}
                    disabled={cursor === results.length - 1}
                    className="focus-ring inline-flex items-center gap-1 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[12px] font-bold text-ink-700 disabled:opacity-40"
                  >
                    Next <ChevronLeft className="h-3.5 w-3.5 rotate-180" />
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-brand-100 bg-brand-50/50 p-4">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-brand-700">
                  <span className="rounded-md bg-white px-2 py-1">{current.questionNo}</span>
                  <span className="rounded-md bg-white px-2 py-1">{current.examPart}</span>
                  <span className="rounded-md bg-white px-2 py-1">{current.module}</span>
                  <span className="rounded-md bg-white px-2 py-1">{current.marks} marks</span>
                  <span className="rounded-md bg-white px-2 py-1">{current.year}</span>
                </div>
                <p className="mt-3 text-[15px] font-bold leading-relaxed text-ink-900">{current.question}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{current.questionBn}</p>
              </div>

              <div className="mt-3 rounded-2xl border border-jade-100 bg-jade-50/60 p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-jade-700">Answer</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-800">{current.answer}</p>
              </div>

              <div className="mt-3 rounded-2xl border border-ink-100 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">Detailed explanation</p>
                <ol className="mt-2 space-y-1.5">
                  {current.explanation.map((line, i) => (
                    <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-ink-700">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-brand-50 text-[10px] font-black text-brand-700">
                        {i + 1}
                      </span>
                      {line}
                    </li>
                  ))}
                </ol>
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-ink-100 pt-3">
                  {current.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-ink-100 px-2.5 py-1 text-[11px] font-semibold text-ink-600">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-ink-50 px-4 py-3">
                <p className="text-[12px] text-ink-600">
                  <span className="font-bold text-ink-900">{remaining}</span> free search{remaining === 1 ? "" : "es"} left after this
                  lookup ({featureFlags.freeSearchLimit} per {featureFlags.freeSearchScope}).
                </p>
                <Link
                  href="/packages"
                  className="focus-ring ml-auto inline-flex items-center gap-1.5 text-[12px] font-bold text-brand-700 hover:text-brand-800"
                >
                  Unlock unlimited search <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : null}

          {status === "idle" ? (
            <p className="text-[12px] text-ink-400">
              Sample question bank ({variant === "hero" ? "teaser" : "teaser"}) — results below are illustrative placeholder data, not
              the live question database.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
