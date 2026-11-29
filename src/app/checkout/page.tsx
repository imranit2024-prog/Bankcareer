"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { featureFlags } from "@/config/site.config";
import { useSession } from "@/components/auth-context";
import { Badge, Container, SectionHeading } from "@/components/ui";
import { CheckoutClient } from "@/components/checkout-client";

export default function CheckoutPage() {
  const { user } = useSession();

  return (
    <div className="bg-ink-50">
      <div className="border-b border-ink-100 bg-white">
        <Container className="py-10">
          <Link
            href="/packages"
            className="focus-ring inline-flex items-center gap-1.5 text-[12.5px] font-bold text-ink-500 hover:text-brand-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to packages
          </Link>
          <div className="mt-3">
            <SectionHeading
              eyebrow="Checkout"
              title="Review and pay"
              description="Selected package or subjects, final price, access duration and the payment step. No real gateway is integrated yet, so payment runs a clearly-labelled simulated flow."
              action={
                <div className="flex flex-wrap gap-2">
                  <Badge tone="jade">
                    <ShieldCheck className="h-3 w-3" /> Prices recomputed server-side
                  </Badge>
                  <Badge tone="amber">Gateway: {featureFlags.paymentGateway}</Badge>
                </div>
              }
            />
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <CheckoutClient account={user} />
      </Container>
    </div>
  );
}
