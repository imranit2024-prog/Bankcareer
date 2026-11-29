"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth-context";
import { useCart } from "@/components/cart-context";
import { cn } from "@/lib/cn";

/** Register + Login form (FRD Page 8). Redirects to `?next=` after success. */
export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? (mode === "register" ? "/packages" : "/");
  const { login, register, user } = useAuth();
  const cart = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result =
      mode === "login" ? await login(email, password) : await register({ name, email, phone, password });
    setBusy(false);
    if (!result.ok) {
      setError(result.error ?? "Something went wrong. Please try again.");
      return;
    }
    router.push(next);
    router.refresh();
  };

  const inputClass =
    "focus-ring w-full rounded-xl border border-ink-200 bg-white px-3.5 py-3 text-sm text-ink-900 placeholder:text-ink-400";

  return (
    <div className="surface-card w-full max-w-md p-6 sm:p-7">
      <div className="flex items-center gap-2">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-900 text-white">
          {mode === "login" ? <Lock className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
        </span>
        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-ink-950">
            {mode === "login" ? "Log in to BPEDIA" : "Create your free account"}
          </h1>
          <p className="text-[12px] text-ink-500">
            {mode === "login"
              ? "Free searches are counted per account once you log in."
              : "Registration is free — 3 free searches and every 10% preview stay open."}
          </p>
        </div>
      </div>

      {user ? (
        <div className="mt-5 rounded-xl border border-jade-200 bg-jade-50 px-4 py-3 text-[12.5px] text-jade-800">
          You are already logged in as <strong>{user.email}</strong>.{" "}
          <Link href={next} className="font-bold underline">
            Continue
          </Link>
        </div>
      ) : null}

      {cart.count > 0 ? (
        <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-[12px] text-brand-800">
          Your cart ({cart.count} item{cart.count === 1 ? "" : "s"}) is preserved while you {mode === "login" ? "log in" : "register"}.
        </div>
      ) : null}

      <form onSubmit={submit} className="mt-5 space-y-3.5">
        {mode === "register" ? (
          <>
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Full name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                placeholder="e.g. Placeholder Candidate"
                className={inputClass}
                autoComplete="name"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">
                Phone <span className="font-medium normal-case text-ink-400">(optional)</span>
              </span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1XXX-XXXXXX"
                className={inputClass}
                autoComplete="tel"
              />
            </label>
          </>
        ) : null}

        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className={inputClass}
            autoComplete="email"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Password</span>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder="At least 8 characters"
              className={cn(inputClass, "pr-11")}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </label>

        {error ? (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-semibold text-rose-700">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-black text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          {mode === "login" ? "Log in" : "Create account"}
        </button>
      </form>

      <p className="mt-4 text-center text-[12.5px] text-ink-500">
        {mode === "login" ? (
          <>
            New to BPEDIA?{" "}
            <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-bold text-brand-700 hover:underline">
              Create a free account
            </Link>
          </>
        ) : (
          <>
            Already registered?{" "}
            <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-bold text-brand-700 hover:underline">
              Log in
            </Link>
          </>
        )}
      </p>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-ink-400">
        By continuing you accept the placeholder{" "}
        <Link href="/terms" className="underline hover:text-brand-700">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-brand-700">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
