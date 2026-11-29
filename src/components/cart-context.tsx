"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { priceLines, resolveCartLines } from "@/lib/catalog";
import type { StoredCartLine } from "@/lib/types";

const STORAGE_KEY = "bpedia.cart.v1";

type CartContextValue = {
  ids: string[];
  lines: StoredCartLine[];
  totals: { subtotal: number; discount: number; total: number; currency: string };
  ready: boolean;
  add: (ids: string | string[]) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStored(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIds(readStored());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* storage blocked — cart stays in memory for this session */
    }
  }, [ids, ready]);

  const add = useCallback((next: string | string[]) => {
    const incoming = Array.isArray(next) ? next : [next];
    setIds((prev) => Array.from(new Set([...prev, ...incoming.filter(Boolean)])));
  }, []);

  const remove = useCallback((id: string) => setIds((prev) => prev.filter((x) => x !== id)), []);
  const clear = useCallback(() => setIds([]), []);

  const lines = useMemo(() => resolveCartLines(ids), [ids]);
  const totals = useMemo(() => priceLines(lines), [lines]);

  const value = useMemo<CartContextValue>(
    () => ({ ids, lines, totals, ready, add, remove, clear, has: (id: string) => ids.includes(id), count: ids.length }),
    [ids, lines, totals, ready, add, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
