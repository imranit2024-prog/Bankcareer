/**
 * Shared, framework-free types for the static BPEDIA website.
 * (The previous Postgres/Drizzle backend has been removed — all state now lives in
 * the browser: cart, demo session, free-search meter and demo purchases.)
 */

export type StoredCartLine = {
  id: string;
  label: string;
  sublabel: string | null;
  price: number;
  accessDays: number;
  kind: "collection" | "subjects" | "bundle";
  packageId: string | null;
  examId: string | null;
  subjectIds: string[];
};

export type AccessStatus = "none" | "purchased" | "expired";

export type ActivePurchase = {
  label: string;
  sublabel: string;
  expiresAt: string;
};

export type AccessSnapshot = {
  authenticated: boolean;
  bySubject: Record<string, AccessStatus>;
  byLine: Record<string, AccessStatus>;
  byPackage: Record<string, AccessStatus>;
  collection: AccessStatus;
  activePurchases: ActivePurchase[];
  anyExpired: boolean;
};

/** A locally-simulated purchase (no server, no database). */
export type DemoPurchase = {
  id: string;
  reference: string;
  lineId: string;
  label: string;
  kind: StoredCartLine["kind"];
  packageId: string | null;
  examId: string | null;
  subjectIds: string[];
  amount: number;
  accessDays: number;
  purchasedAt: string;
  expiresAt: string;
};
