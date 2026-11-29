import type { Metadata } from "next";
import type { ReactNode } from "react";
import { allPackageIds, describePackage } from "@/config/packages.config";

export function generateStaticParams() {
  return allPackageIds.map((packageId) => ({ packageId }));
}

export async function generateMetadata({ params }: { params: Promise<{ packageId: string }> }): Promise<Metadata> {
  const { packageId } = await params;
  const described = describePackage(packageId);
  if (!described) return { title: "Package not found" };
  return { title: `${described.title} — Package Details`, description: described.subtitle };
}

export default function PackageSegmentLayout({ children }: { children: ReactNode }) {
  return children;
}
