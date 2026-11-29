import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, LayoutDashboard, Search, ShoppingCart } from "lucide-react";
import { featureFlags } from "@/config/site.config";
import { Container } from "@/components/ui";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Login",
  description: "Log in to BPEDIA to see your purchase status, saved cart and free-search allowance.",
};

export default function LoginPage() {
  return (
    <Container className="py-12">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
          <Suspense fallback={<div className="skeleton h-[460px] w-full max-w-md rounded-3xl" />}>
            <AuthForm mode="login" />
          </Suspense>
        </div>

        <div className="order-1 lg:order-2">
          <h1 className="text-[clamp(1.7rem,3.8vw,2.5rem)] font-black leading-tight tracking-tight text-ink-950">
            Welcome back
          </h1>
          <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-ink-600">
            Log in to see your Purchased / Expired status on every subject, keep your cart, and continue to the Student Dashboard
            if you already have active access.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              { icon: Search, text: `${featureFlags.freeSearchLimit} free searches per ${featureFlags.freeSearchScope} — your remaining count appears in the header.` },
              { icon: ShoppingCart, text: "Cart lines survive logout; checkout recomputes every price server-side." },
              { icon: LayoutDashboard, text: "A persistent “Dashboard” link appears in the header once you have an active purchase." },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <item.icon className="h-4 w-4" />
                </span>
                <span className="text-[13px] leading-relaxed text-ink-700">{item.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4">
            <p className="text-[12.5px] text-ink-600">No account yet?</p>
            <Link
              href="/register"
              className="focus-ring inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-700 hover:underline"
            >
              Register free <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
