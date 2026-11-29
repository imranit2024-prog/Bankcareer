"use client";

/**
 * Static-only demo session.
 *
 * There is no backend: this provider keeps the signed-in demo profile, the
 * free-search meter and simulated purchases in localStorage. It intentionally
 * mimics the shape of a real account/entitlement API so the UI (Purchased /
 * Expired / Not-purchased states, header counter, Dashboard handoff) behaves
 * exactly as it will once a real backend is connected.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { featureFlags } from "@/config/site.config";
import { buildSnapshot, linesToPurchases, EMPTY_SNAPSHOT } from "@/lib/demo-access";
import type { AccessSnapshot, DemoPurchase, StoredCartLine } from "@/lib/types";

const SESSION_KEY = "bpedia.demo.session.v1";
const PURCHASES_KEY = "bpedia.demo.purchases.v1";
const METER_KEY = "bpedia.demo.meter.v1";
export const LAST_ORDER_KEY = "bpedia.demo.lastOrder.v1";

export type Meter = {
  limit: number;
  used: number;
  remaining: number;
  exhausted: boolean;
  scope: "account" | "session";
};

export type AuthUser = { id: string; name: string; email: string };

type AccessInfo = {
  activePurchases: AccessSnapshot["activePurchases"];
  anyExpired: boolean;
  collection: string;
  purchasedSubjectCount: number;
};

export type DemoOrder = {
  reference: string;
  status: "paid" | "failed";
  total: number;
  method: string;
  createdAt: string;
  failureReason?: string;
  lines: StoredCartLine[];
  purchases: DemoPurchase[];
};

type Result = { ok: boolean; error?: string };

type SessionValue = {
  ready: boolean;
  user: AuthUser | null;
  snapshot: AccessSnapshot;
  purchases: DemoPurchase[];
  access: AccessInfo;
  meter: Meter;
  /** kept for components that only need "has any active access" */
  loading: boolean;
  hasActivePurchase: boolean;
  refresh: () => void;
  login: (email: string, password: string) => Promise<Result>;
  register: (input: { name: string; email: string; phone?: string; password: string }) => Promise<Result>;
  logout: () => Promise<void>;
  consumeSearch: () => { allowed: boolean; meter: Meter };
  completePurchase: (lines: StoredCartLine[], method: string, outcome: "success" | "failure") => DemoOrder;
  lastOrder: DemoOrder | null;
  expireAll: () => void;
  resetDemo: () => void;
};

const baseMeter = (): Meter => ({
  limit: featureFlags.freeSearchLimit,
  used: 0,
  remaining: featureFlags.freeSearchLimit,
  exhausted: false,
  scope: featureFlags.freeSearchScope,
});

const SessionContext = createContext<SessionValue | null>(null);

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — state stays in memory */
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [purchases, setPurchases] = useState<DemoPurchase[]>([]);
  const [meter, setMeter] = useState<Meter>(baseMeter);
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(null);
  const meterRef = useRef<Meter>(baseMeter());

  const applyMeter = useCallback((next: Meter) => {
    meterRef.current = next;
    setMeter(next);
    writeJSON(METER_KEY, next);
  }, []);

  useEffect(() => {
    setUser(readJSON<AuthUser | null>(SESSION_KEY, null));
    setPurchases(readJSON<DemoPurchase[]>(PURCHASES_KEY, []));
    setLastOrder(readJSON<DemoOrder | null>(LAST_ORDER_KEY, null));
    const stored = readJSON<Meter | null>(METER_KEY, null);
    const limit = featureFlags.freeSearchLimit;
    const next = stored
      ? { ...stored, limit, remaining: Math.max(0, limit - stored.used), exhausted: stored.used >= limit, scope: featureFlags.freeSearchScope }
      : baseMeter();
    meterRef.current = next;
    setMeter(next);
    setReady(true);
  }, []);

  const persistPurchases = useCallback((next: DemoPurchase[]) => {
    setPurchases(next);
    writeJSON(PURCHASES_KEY, next);
  }, []);

  const register = useCallback(async (input: { name: string; email: string; phone?: string; password: string }): Promise<Result> => {
    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();
    if (name.length < 2) return { ok: false, error: "Please enter your full name." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." };
    if (input.password.length < 8) return { ok: false, error: "Password must be at least 8 characters." };
    const nextUser = { id: `demo-${email}`, name, email };
    setUser(nextUser);
    writeJSON(SESSION_KEY, nextUser);
    return { ok: true };
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<Result> => {
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return { ok: false, error: "Please enter a valid email address." };
    if (password.length < 8) return { ok: false, error: "Password must be at least 8 characters." };
    const existing = readJSON<AuthUser | null>(SESSION_KEY, null);
    const name = existing && existing.email === clean ? existing.name : clean.split("@")[0]?.replace(/[._-]+/g, " ") ?? "BPEDIA Student";
    const nextUser = {
      id: `demo-${clean}`,
      name: name.replace(/\b\w/g, (c) => c.toUpperCase()),
      email: clean,
    };
    setUser(nextUser);
    writeJSON(SESSION_KEY, nextUser);
    return { ok: true };
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      /* noop */
    }
  }, []);

  const refresh = useCallback(() => {
    setPurchases(readJSON<DemoPurchase[]>(PURCHASES_KEY, []));
  }, []);

  const consumeSearch = useCallback(() => {
    const current = meterRef.current;
    if (current.used >= current.limit) return { allowed: false, meter: current };
    const used = current.used + 1;
    const next: Meter = {
      ...current,
      used,
      remaining: Math.max(0, current.limit - used),
      exhausted: used >= current.limit,
    };
    applyMeter(next);
    return { allowed: true, meter: next };
  }, [applyMeter]);

  const completePurchase = useCallback(
    (lines: StoredCartLine[], method: string, outcome: "success" | "failure"): DemoOrder => {
      const now = new Date();
      const { purchases: newPurchases, reference, total } = linesToPurchases(lines, now);
      const order: DemoOrder =
        outcome === "success"
          ? {
              reference,
              status: "paid",
              total,
              method,
              createdAt: now.toISOString(),
              lines,
              purchases: newPurchases,
            }
          : {
              reference,
              status: "failed",
              total,
              method,
              createdAt: now.toISOString(),
              failureReason: "Payment declined by the simulated gateway (insufficient balance / cancelled at the gateway).",
              lines,
              purchases: [],
            };

      writeJSON(LAST_ORDER_KEY, order);
      setLastOrder(order);
      if (outcome === "success") {
        persistPurchases([...purchases, ...newPurchases]);
        applyMeter({ ...meterRef.current, used: 0, remaining: meterRef.current.limit, exhausted: false });
      }
      return order;
    },
    [applyMeter, persistPurchases, purchases],
  );

  const expireAll = useCallback(() => {
    const past = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
    persistPurchases(purchases.map((p) => ({ ...p, expiresAt: past })));
  }, [persistPurchases, purchases]);

  const resetDemo = useCallback(() => {
    persistPurchases([]);
    applyMeter(baseMeter());
    setLastOrder(null);
    try {
      window.localStorage.removeItem(LAST_ORDER_KEY);
    } catch {
      /* noop */
    }
  }, [applyMeter, persistPurchases]);

  const snapshot = useMemo(() => buildSnapshot(purchases, Boolean(user)), [purchases, user]);

  const access: AccessInfo = useMemo(
    () => ({
      activePurchases: snapshot.activePurchases,
      anyExpired: snapshot.anyExpired,
      collection: snapshot.collection,
      purchasedSubjectCount: Object.values(snapshot.bySubject).filter((s) => s === "purchased").length,
    }),
    [snapshot],
  );

  const value = useMemo<SessionValue>(
    () => ({
      ready,
      user,
      snapshot: ready ? snapshot : { ...EMPTY_SNAPSHOT, authenticated: Boolean(user) },
      purchases,
      access,
      meter,
      loading: !ready,
      hasActivePurchase: access.activePurchases.length > 0,
      refresh,
      login,
      register,
      logout,
      consumeSearch,
      completePurchase,
      lastOrder,
      expireAll,
      resetDemo,
    }),
    [ready, user, snapshot, purchases, access, meter, refresh, login, register, logout, consumeSearch, completePurchase, lastOrder, expireAll, resetDemo],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside SessionProvider");
  return ctx;
}

/** Back-compat alias used by the existing UI components. */
export const useAuth = useSession;

/** Back-compat alias for the root layout. */
export const AuthProvider = SessionProvider;
