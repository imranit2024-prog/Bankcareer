import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { site } from "@/config/site.config";
import { Badge, Container, InfoNote, Section, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata: Metadata = {
  title: "Contact Support",
  description: "Reach BPEDIA support about purchases, access, content or live classes — form and direct contact details.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-white">
        <Container className="py-12">
          <SectionHeading
            eyebrow="Contact"
            title="Talk to BPEDIA support"
            description="Payment trouble, access expiry, content feedback, live-class timing or an institutional plan — send it here and support replies within one working day."
            action={<Badge tone="jade">{site.supportHours}</Badge>}
          />
        </Container>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          <ContactForm />

          <aside className="space-y-4">
            <div className="surface-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Direct contact</p>
              <ul className="mt-3 space-y-3">
                {[
                  { icon: Mail, label: "Email", value: site.supportEmail, href: `mailto:${site.supportEmail}` },
                  { icon: Phone, label: "Phone / WhatsApp", value: site.supportPhone, href: `tel:${site.supportPhone.replace(/\s/g, "")}` },
                  { icon: Clock, label: "Support hours", value: site.supportHours },
                  { icon: MapPin, label: "Office", value: site.address },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-400">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className="block text-[13px] font-bold text-ink-900 hover:text-brand-700">
                          {item.value}
                        </a>
                      ) : (
                        <span className="block text-[13px] font-bold text-ink-900">{item.value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card p-5">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                <MessageSquare className="h-3.5 w-3.5 text-brand-500" /> Social channels
              </p>
              <ul className="mt-3 grid gap-2">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="focus-ring flex items-center justify-between rounded-xl border border-ink-100 bg-white px-3.5 py-2.5 text-[12.5px] font-bold text-ink-800 hover:border-brand-200 hover:text-brand-700"
                    >
                      {social.label}
                      <span className="text-[11.5px] font-semibold text-ink-400">{social.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] text-ink-400">Placeholder handles — [CONFIG] until the client supplies real links.</p>
            </div>

            <InfoNote tone="amber">
              Paying for an order? Include the order reference (format <strong>BL-XXXXXX-XXXX</strong>) shown on the confirmation or
              failure screen so support can reconcile a pending or failed payment quickly.
            </InfoNote>
          </aside>
        </div>
      </Section>

      <Section tone="muted" id="faq">
        <SectionHeading
          eyebrow="Before you write"
          title="Answers to the most common questions"
          description="The full FAQ is also surfaced on the Home and Package Details pages from the same configuration source."
        />
        <div className="mt-6">
          <FaqAccordion limit={6} />
        </div>
      </Section>
    </>
  );
}
