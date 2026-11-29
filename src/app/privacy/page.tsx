import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Placeholder privacy policy describing what the BPEDIA Public Website collects and why.",
};

export default function PrivacyPage() {
  return <LegalPageView pageKey="privacy" />;
}
