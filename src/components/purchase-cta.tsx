"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Check, Loader2, ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { useAuth } from "@/components/auth-context";
import { formatMoney } from "@/lib/catalog";
import { cn } from "@/lib/cn";

/** Purchase CTA used on Package Details: routes to Checkout with the package pre-selected. */
export function PurchaseCta({
  lineIds,
  price,
  label = "Purchase",
  size = "lg",
  variant = "primary",
}: {
  lineIds: string[];
  price: number;
  label?: string;
  size?: "md" | "lg";
  variant?: "primary" | "gold";
}) {
  const cart = useCart();
  const router = useRouter();
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);

  const inCart = lineIds.length > 0 && lineIds.every((id) => cart.has(id));

  const buyNow = () => {
    setBusy(true);
    cart.add(lineIds);
    // Small delay so the cart context flushes to storage before checkout reads it.
    window.setTimeout(() => {
      router.push(user ? "/checkout" : `/login?next=/checkout`);
      setBusy(false);
    }, 120);
  };

  const sizes = size === "lg" ? "px-6 py-3.5 text-[15px]" : "px-4 py-2.5 text-[13px]";
  const variants =
    variant === "gold"
      ? "bg-amber-glow text-ink-950 hover:brightness-105"
      : "bg-brand-600 text-white hover:bg-brand-700";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={buyNow}
        disabled={busy}
        className={cn(
          "focus-ring inline-flex items-center justify-center gap-2 rounded-xl font-black shadow-[0_14px_30px_-18px_rgba(11,27,61,0.9)] transition disabled:opacity-60",
          variants,
          sizes,
        )}
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
        {label} · {formatMoney(price)}
      </button>
      <button
        type="button"
        onClick={() => (inCart ? cart.remove(lineIds[0] ?? "") : cart.add(lineIds))}
        className={cn(
          "focus-ring inline-flex items-center justify-center gap-2 rounded-xl border px-4 font-bold transition",
          sizes,
          inCart ? "border-jade-200 bg-jade-50 text-jade-700" : "border-ink-200 bg-white text-ink-800 hover:border-brand-300 hover:text-brand-700",
        )}
      >
        {inCart ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
        {inCart ? "In cart" : "Add to cart"}
      </button>
      {!user ? (
        <p className="text-[11.5px] text-ink-400">You will be asked to log in or register at checkout.</p>
      ) : null}
    </div>
  );
}
