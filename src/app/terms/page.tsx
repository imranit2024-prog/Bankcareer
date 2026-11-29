import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Placeholder terms governing use of the BPEDIA Public Website, previews, search teaser and purchases.",
};

export default function TermsPage() {
  return <LegalPageView pageKey="terms" />;
}
