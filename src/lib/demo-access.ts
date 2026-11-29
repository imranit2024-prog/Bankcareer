/**
 * Pure helpers that derive Not-purchased / Purchased / Expired states from the
 * browser-local list of simulated purchases. No server, no database.
 */

import { combinedCollection, getPackageType } from "@/config/packages.config";
import { subjectsForExam } from "@/config/exams.config";
import { priceLines } from "@/lib/catalog";
import type { AccessSnapshot, AccessStatus, DemoPurchase, StoredCartLine } from "@/lib/types";

export const EMPTY_SNAPSHOT: AccessSnapshot = {
  authenticated: false,
  bySubject: {},
  byLine: {},
  byPackage: {},
  collection: "none",
  activePurchases: [],
  anyExpired: false,
};

export function buildSnapshot(purchases: DemoPurchase[], authenticated: boolean, now = Date.now()): AccessSnapshot {
  if (purchases.length === 0) return { ...EMPTY_SNAPSHOT, authenticated };

  const bySubject: Record<string, AccessStatus> = {};
  const byLine: Record<string, AccessStatus> = {};
  const byPackage: Record<string, AccessStatus> = {};
  let collection: AccessStatus = "none";
  const activePurchases: AccessSnapshot["activePurchases"] = [];
  let anyExpired = false;

  for (const row of purchases) {
    const isActive = new Date(row.expiresAt).getTime() > now;
    const status: AccessStatus = isActive ? "purchased" : "expired";
    if (!isActive) anyExpired = true;

    byLine[row.lineId] = status;

    for (const subjectId of row.subjectIds) {
      if (bySubject[subjectId] === "purchased") continue;
      bySubject[subjectId] = status;
    }

    if (row.packageId) {
      if (byPackage[row.packageId] !== "purchased") byPackage[row.packageId] = status;
      if (row.packageId === combinedCollection.id && collection !== "purchased") collection = status;
    }

    if (isActive) {
      activePurchases.push({
        label: row.label,
        sublabel: `${row.accessDays}-day access · ${row.subjectIds.length} subject${row.subjectIds.length === 1 ? "" : "s"}`,
        expiresAt: row.expiresAt,
      });
    }
  }

  return { authenticated, bySubject, byLine, byPackage, collection, activePurchases, anyExpired };
}

export function subjectStatus(snapshot: AccessSnapshot, subjectId: string): AccessStatus {
  return snapshot.bySubject[subjectId] ?? "none";
}

export function packageCoverage(snapshot: AccessSnapshot, packageId: string) {
  const pkg = getPackageType(packageId);
  if (!pkg) return { status: "none" as AccessStatus, covered: 0, total: 0 };
  const ids = subjectsForExam(pkg.examId).map((s) => s.id);
  const covered = ids.filter((id) => snapshot.bySubject[id] === "purchased").length;
  const expired = ids.filter((id) => snapshot.bySubject[id] === "expired").length;
  const status: AccessStatus =
    covered === ids.length && ids.length > 0 ? "purchased" : expired > 0 && covered === 0 ? "expired" : "none";
  return { status, covered, total: ids.length };
}

/** Turns cart lines into demo purchases with a reference + expiry window. */
export function linesToPurchases(lines: StoredCartLine[], now = new Date()): { purchases: DemoPurchase[]; reference: string; total: number } {
  const reference = `BP-${now.getTime().toString(36).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  const purchases = lines.map((line, index) => ({
    id: `${reference}-${index + 1}`,
    reference,
    lineId: line.id,
    label: line.label,
    kind: line.kind,
    packageId: line.packageId,
    examId: line.examId,
    subjectIds: line.subjectIds,
    amount: line.price,
    accessDays: line.accessDays,
    purchasedAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + line.accessDays * 24 * 60 * 60 * 1000).toISOString(),
  }));
  return { purchases, reference, total: priceLines(lines).total };
}

export type { AccessSnapshot, AccessStatus } from "@/lib/types";
