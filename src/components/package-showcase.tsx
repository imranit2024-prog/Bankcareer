import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featureFlags } from "@/config/site.config";
import { packageCoverage, type AccessSnapshot } from "@/lib/demo-access";
import { packagesForExam } from "@/config/packages.config";
import { PackageModelA } from "@/components/package-model-a";
import { PackageModelB } from "@/components/package-model-b";

/**
 * Package showcase (FRD Page 3). One config flag decides which model renders:
 * featureFlags.packageModel = "combined" | "perSubject" | "both" (default: both).
 */
export function PackageShowcase({
  examId,
  snapshot,
  showModelA = true,
  showModelB = true,
}: {
  examId?: string;
  snapshot: AccessSnapshot;
  showModelA?: boolean;
  showModelB?: boolean;
}) {
  const model = featureFlags.packageModel;
  const renderA = showModelA && (model === "combined" || model === "both");
  const renderB = showModelB && (model === "perSubject" || model === "both");

  const packageIds = examId ? packagesForExam(examId).map((p) => p.id) : packagesForExam("jaibb").map((p) => p.id);
  const statusByPackage: Record<string, "none" | "purchased" | "expired"> = {};
  for (const id of packageIds) statusByPackage[id] = packageCoverage(snapshot, id).status;

  return (
    <div className="grid gap-6">
      {renderA ? <PackageModelA status={snapshot.collection} /> : null}

      {renderB ? (
        <PackageModelB
          examId={examId ?? "jaibb"}
          statusBySubject={snapshot.bySubject}
          statusByPackage={statusByPackage}
        />
      ) : null}

      {!renderA && !renderB ? (
        <div className="surface-card p-6 text-center">
          <p className="text-sm font-bold text-ink-800">No package model is currently enabled.</p>
          <p className="mt-1 text-[13px] text-ink-500">
            Set <code className="rounded bg-ink-100 px-1">featureFlags.packageModel</code> to “combined”, “perSubject” or
            “both” in <code className="rounded bg-ink-100 px-1">src/config/site.config.ts</code>.
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4">
        <p className="text-[12.5px] text-ink-600">
          Not sure which model fits your plan? Compare everything on one page — prices, durations and included subjects.
        </p>
        <Link
          href="/packages"
          className="focus-ring ml-auto inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-brand-800"
        >
          Notes Collection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
