import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Check, Eye, Search, ShieldCheck } from "lucide-react";
import { featureFlags } from "@/config/site.config";
import { Container } from "@/components/ui";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a free BPEDIA account to track free searches, previews and purchases.",
};

const perks = [
  { icon: Search, text: `${featureFlags.freeSearchLimit} free advanced searches, counted per ${featureFlags.freeSearchScope}` },
  { icon: Eye, text: `${featureFlags.previewPercent}% free preview of every published subject` },
  { icon: ShieldCheck, text: "Cart preserved across sessions, one-click checkout" },
  { icon: Check, text: "Purchase history, access duration and expiry in one place" },
];

export default function RegisterPage() {
  return (
    <Container className="py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div>
          <h1 className="text-[clamp(1.7rem,3.8vw,2.5rem)] font-black leading-tight tracking-tight text-ink-950">
            Create your free account
          </h1>
          <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-ink-600">
            Registration is free and takes a few seconds. Your account keeps your free-search allowance, your cart and your
            purchase history together — and after payment it is the key that hands you off to the Student Dashboard.
          </p>
          <ul className="mt-6 space-y-3">
            {perks.map((perk) => (
              <li key={perk.text} className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <perk.icon className="h-4 w-4" />
                </span>
                <span className="text-[13px] leading-relaxed text-ink-700">{perk.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2 text-[12.5px]">
            <Link href="/terms" className="font-bold text-brand-700 hover:underline">
              Terms of Service
            </Link>
            <span className="text-ink-300">·</span>
            <Link href="/privacy" className="font-bold text-brand-700 hover:underline">
              Privacy Policy
            </Link>
            <span className="text-ink-300">·</span>
            <Link href="/refund" className="font-bold text-brand-700 hover:underline">
              Refund Policy
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Suspense fallback={<div className="skeleton h-[520px] w-full max-w-md rounded-3xl" />}>
            <AuthForm mode="register" />
          </Suspense>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4">
        <p className="text-[12.5px] text-ink-600">
          Already purchased? Go straight to the Student Dashboard handoff point.
        </p>
        <Link
          href="/dashboard"
          className="focus-ring inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700 hover:underline"
        >
          Dashboard <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Container>
  );
}
