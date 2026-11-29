import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Placeholder refund policy for digital exam-preparation content, failed payments and duplicate charges.",
};

export default function RefundPage() {
  return <LegalPageView pageKey="refund" />;
}
