"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, LogOut, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { navLinks, site, featureFlags } from "@/config/site.config";
import { useAuth } from "@/components/auth-context";
import { useCart } from "@/components/cart-context";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/catalog";

function HeaderLogo() {
  return (
    <Link href="/" className="focus-ring group flex items-center rounded-xl" aria-label={`${site.name} home`}>
      <Logo size="md" />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { user, loading, hasActivePurchase, access, meter, logout } = useAuth();
  const cart = useCart();

  useEffect(() => {
    setMobileOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/92 backdrop-blur-md">
      <div className="hidden bg-brand-950 text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-1.5 text-[11px]">
          <p className="font-medium text-brand-100/90">
            {site.tagline} — <span className="font-semibold text-white">Learn</span> ·{" "}
            <span className="font-semibold text-white">Practice</span> ·{" "}
            <span className="font-semibold text-white">Support</span>
          </p>
          <p className="text-brand-100/80">
            {site.supportEmail} · {site.supportPhone}
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <HeaderLogo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "focus-ring rounded-lg px-3 py-2 text-[13px] font-semibold transition",
                isActive(link.href) ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-ink-50 hover:text-ink-900",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {meter && !meter.exhausted ? (
            <span className="hidden items-center gap-1.5 rounded-full border border-jade-100 bg-jade-50 px-3 py-1.5 text-[11px] font-bold text-jade-700 xl:inline-flex">
              <Search className="h-3.5 w-3.5" />
              {meter.remaining} free search{meter.remaining === 1 ? "" : "es"} left
            </span>
          ) : null}

          {hasActivePurchase ? (
            <Link
              href="/dashboard"
              className="focus-ring hidden items-center gap-1.5 rounded-xl bg-jade-500 px-3.5 py-2 text-[13px] font-bold text-white transition hover:bg-jade-600 sm:inline-flex"
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
          ) : null}

          <Link
            href="/checkout"
            className="focus-ring relative inline-flex items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13px] font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
            aria-label={`Cart, ${cart.count} item(s)`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">{cart.count > 0 ? formatMoney(cart.totals.total) : "Cart"}</span>
            {cart.count > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-black text-white">
                {cart.count}
              </span>
            ) : null}
          </Link>

          {loading ? (
            <span className="hidden h-9 w-24 animate-pulse rounded-xl bg-ink-100 sm:block" />
          ) : user ? (
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                aria-expanded={accountOpen}
                className="focus-ring flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13px] font-semibold text-ink-800 transition hover:border-brand-300"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-[11px] font-black text-white">
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-[9rem] truncate">{user.name.split(" ")[0]}</span>
              </button>
              {accountOpen ? (
                <div className="absolute right-0 top-12 w-72 surface-card overflow-hidden p-2 rise">
                  <div className="rounded-xl bg-ink-50 px-3 py-2.5">
                    <p className="truncate text-[13px] font-bold text-ink-900">{user.name}</p>
                    <p className="truncate text-[11px] text-ink-500">{user.email}</p>
                    <p className="mt-1.5 text-[11px] font-semibold text-ink-600">
                      {hasActivePurchase
                        ? `${access?.activePurchases.length ?? 0} active purchase(s) · ${access?.purchasedSubjectCount ?? 0} subjects unlocked`
                        : access?.anyExpired
                          ? "Access expired — renew to keep studying"
                          : "No active purchase yet"}
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="focus-ring mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50"
                  >
                    <LayoutDashboard className="h-4 w-4 text-brand-600" />
                    Student Dashboard
                    <span className="ml-auto rounded bg-ink-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-ink-500">
                      handoff
                    </span>
                  </Link>
                  <Link
                    href="/checkout"
                    className="focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50"
                  >
                    <ShoppingCart className="h-4 w-4 text-brand-600" />
                    Cart & Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="focus-ring flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Log out
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="focus-ring inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-semibold text-ink-700 transition hover:bg-ink-50"
              >
                <User className="h-4 w-4" />
                Login
              </Link>
              <Link
                href="/register"
                className="focus-ring rounded-xl bg-brand-600 px-3.5 py-2 text-[13px] font-bold text-white shadow-[0_10px_24px_-14px_rgba(28,79,216,0.9)] transition hover:bg-brand-700"
              >
                Register
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-700 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-ink-100 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <nav className="grid gap-1" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "focus-ring rounded-lg px-3 py-2.5 text-sm font-semibold",
                    isActive(link.href) ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-ink-50",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/live-classes" className="focus-ring rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50">
                Live Classes & Quick Solutions
              </Link>
              <Link href="/faq" className="focus-ring rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50">
                FAQ
              </Link>
            </nav>
            <div className="mt-3 grid gap-2 border-t border-ink-100 pt-3">
              <Link
                href="/dashboard"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-jade-200 bg-jade-50 px-3 py-2.5 text-sm font-bold text-jade-700"
              >
                <LayoutDashboard className="h-4 w-4" />
                Student Dashboard
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-bold text-rose-700"
                >
                  <LogOut className="h-4 w-4" />
                  Log out ({user.name.split(" ")[0]})
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-xl border border-ink-200 px-3 py-2.5 text-sm font-semibold text-ink-800"
                  >
                    <User className="h-4 w-4" /> Login
                  </Link>
                  <Link
                    href="/register"
                    className="focus-ring inline-flex items-center justify-center rounded-xl bg-brand-600 px-3 py-2.5 text-sm font-bold text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
              <p className="px-1 text-[11px] text-ink-400">
                Free search teaser: {featureFlags.freeSearchLimit} searches · preview: {featureFlags.previewPercent}% of each subject
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
