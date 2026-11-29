/**
 * Cart-line catalog: resolves a stable line id into a price/label/duration.
 * Server routes ALWAYS recompute prices through this module, so a tampered
 * client cart can never change what an order costs.
 *
 * Line id grammar:
 *   col:{collectionId}                 → Model A combined bundle
 *   pkg:{packageTypeId}:ba             → Model B all-subjects ("BA") bundle
 *   pkg:{packageTypeId}:subj:{subjId}  → Model B single subject
 */

import { combinedCollection, getPackageType, noteTiers } from "@/config/packages.config";
import { getExam, getSubject, subjects } from "@/config/exams.config";
import { featureFlags } from "@/config/site.config";
import type { StoredCartLine } from "@/lib/types";

export function resolveCartLine(id: string): StoredCartLine | null {
  if (id.startsWith("col:")) {
    const collectionId = id.slice(4);
    if (collectionId !== combinedCollection.id) return null;
    const longest = Math.max(...noteTiers.map((t) => t.durationDays));
    return {
      id,
      label: combinedCollection.title,
      sublabel: `${noteTiers.map((t) => `${t.name} (${t.durationDays}d)`).join(" · ")}`,
      price: combinedCollection.price,
      accessDays: featureFlags.collectionUnlockMode === "unlock-together" ? longest : longest,
      kind: "collection",
      packageId: combinedCollection.id,
      examId: null,
      subjectIds: subjects.map((s) => s.id),
    };
  }

  if (id.startsWith("pkg:")) {
    const [, packageId, selector, subjectId] = id.split(":");
    const pkg = getPackageType(packageId);
    if (!pkg) return null;
    const exam = getExam(pkg.examId);

    if (selector === "ba") {
      return {
        id,
        label: `${pkg.title} — All Subjects (${pkg.bundleLabel})`,
        sublabel: `${pkg.subjectIds.length} subjects · ${pkg.accessDays}-day access · ${exam?.code ?? ""}`,
        price: pkg.bundlePrice,
        accessDays: pkg.accessDays,
        kind: "bundle",
        packageId: pkg.id,
        examId: pkg.examId,
        subjectIds: [...pkg.subjectIds],
      };
    }

    if (selector === "subj" && subjectId) {
      const subject = getSubject(subjectId);
      if (!subject || !pkg.subjectIds.includes(subject.id)) return null;
      return {
        id,
        label: `${pkg.title} — ${subject.name}`,
        sublabel: `${subject.nameBn} · per-subject price · ${pkg.accessDays}-day access`,
        price: pkg.perSubjectPrice,
        accessDays: pkg.accessDays,
        kind: "subjects",
        packageId: pkg.id,
        examId: pkg.examId,
        subjectIds: [subject.id],
      };
    }
  }

  return null;
}

export function resolveCartLines(ids: string[]): StoredCartLine[] {
  const seen = new Set<string>();
  const lines: StoredCartLine[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const line = resolveCartLine(id);
    if (line) lines.push(line);
  }
  return lines;
}

export function priceLines(lines: StoredCartLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.price, 0);
  const discount = 0; // [CONFIG] coupons are not part of the public-website scope yet
  return { subtotal, discount, total: subtotal - discount, currency: featureFlags.currency };
}

export function formatMoney(amount: number) {
  return `${featureFlags.currencySymbol}${amount.toLocaleString("en-US")}`;
}
