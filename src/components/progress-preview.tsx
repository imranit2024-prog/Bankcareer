import Link from "next/link";
import { ArrowRight, BarChart3, CalendarClock, Flame, LayoutDashboard, Target } from "lucide-react";
import { progressPreview } from "@/config/content.config";
import { Badge, ConfigTag } from "@/components/ui";

/**
 * "Track Your Progress" — a static, screenshot-style illustration of a Dashboard
 * progress report. NOT a real widget: preparation tracking is out of scope here.
 */
export function ProgressPreview() {
  const maxMins = Math.max(...progressPreview.weekly.map((d) => d.mins));
  const ring = 2 * Math.PI * 52;

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 bg-brand-950 px-5 py-3 text-white">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-4 w-4 text-brand-200" />
          <p className="text-[13px] font-extrabold">Student Dashboard · My Preparation</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-white/12 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-100">
            Static preview
          </span>
          <ConfigTag label="not live data" className="border-white/25 bg-white/10 text-brand-100" />
        </div>
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-[240px_1fr]">
        <div className="rounded-2xl border border-ink-100 bg-ink-50/70 p-4">
          <div className="relative mx-auto h-32 w-32">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#e8ecf4" strokeWidth="12" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#0f9d76"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={ring}
                strokeDashoffset={ring - (ring * progressPreview.overall) / 100}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="metric text-3xl font-black text-ink-900">{progressPreview.overall}%</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-400">readiness</p>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              { icon: CalendarClock, value: `${progressPreview.daysLeft}`, label: "days left" },
              { icon: Flame, value: `${progressPreview.studyStreak}`, label: "day streak" },
              { icon: Target, value: `${progressPreview.mcqAccuracy}%`, label: "accuracy" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white px-2 py-2">
                <item.icon className="mx-auto h-3.5 w-3.5 text-brand-500" />
                <p className="metric mt-1 text-sm font-black text-ink-900">{item.value}</p>
                <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-ink-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="grid gap-2 sm:grid-cols-2">
            {progressPreview.exams.map((exam) => (
              <div key={exam.name} className="rounded-xl border border-ink-100 bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[12.5px] font-extrabold text-ink-900">{exam.name}</p>
                  <p className="metric text-[12.5px] font-black" style={{ color: exam.tone }}>
                    {exam.readiness}%
                  </p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink-100">
                  <div className="h-full rounded-full" style={{ width: `${exam.readiness}%`, backgroundColor: exam.tone }} />
                </div>
                <p className="mt-1.5 text-[10.5px] text-ink-400">Placeholder readiness — syllabus pending</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-ink-100 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-ink-800">
                <BarChart3 className="h-3.5 w-3.5 text-brand-600" /> Study minutes this week
              </p>
              <p className="metric text-[11.5px] font-bold text-ink-500">
                {progressPreview.weekly.reduce((sum, d) => sum + d.mins, 0)} min total
              </p>
            </div>
            <div className="mt-3 flex h-28 items-end gap-2">
              {progressPreview.weekly.map((day) => (
                <div key={day.day} className="flex flex-1 flex-col items-center gap-1">
                  <span className="metric text-[9.5px] font-bold text-ink-400">{day.mins}</span>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-brand-700 to-brand-400"
                    style={{ height: `${(day.mins / maxMins) * 100}%` }}
                  />
                  <span className="text-[9.5px] font-bold uppercase text-ink-400">{day.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-rose-100 bg-rose-50/60 p-4">
            <p className="text-[12px] font-extrabold text-rose-800">Weak areas to revisit</p>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-3">
              {progressPreview.weakAreas.map((area) => (
                <li key={`${area.subject}-${area.section}`} className="rounded-lg bg-white px-2.5 py-2">
                  <p className="text-[11.5px] font-bold text-ink-800">
                    {area.subject} · {area.section}
                  </p>
                  <p className="metric text-[11px] font-black text-rose-600">{area.accuracy}% accuracy</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-ink-100 bg-ink-50 px-5 py-3">
        <Badge tone="amber">{progressPreview.disclaimer}</Badge>
        <Link
          href="/dashboard"
          className="focus-ring ml-auto inline-flex items-center gap-2 text-[12.5px] font-bold text-brand-700 hover:text-brand-800"
        >
          View the Dashboard handoff placeholder <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
