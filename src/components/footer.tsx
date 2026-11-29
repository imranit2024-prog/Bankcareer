import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { footerGroups, navLinks, site, featureFlags, openFlags } from "@/config/site.config";
import { exams } from "@/config/exams.config";
import { Container } from "@/components/ui";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-brand-900/40 bg-brand-950 text-brand-100">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Logo variant="light" size="lg" />
              <span className="rounded-md border border-white/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-200/80">
                {exams.map((e) => e.code).join(" · ")}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-100/75">{site.tagline}.</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-brand-100/60">
              Learn with structured notes · Practice with MCQ tests · Get support through live classes and quick solutions.
            </p>

            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-brand-100/80">
                <Mail className="h-4 w-4 text-brand-300" />
                <a className="hover:text-white" href={`mailto:${site.supportEmail}`}>
                  {site.supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2 text-brand-100/80">
                <Phone className="h-4 w-4 text-brand-300" />
                {site.supportPhone}
              </li>
              <li className="flex items-start gap-2 text-brand-100/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                {site.address}
              </li>
              <li className="text-brand-100/60">{site.supportHours}</li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-brand-100 transition hover:border-white/35 hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">{group.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="text-sm text-brand-100/75 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-200">
            Open flags — confirm before final launch
          </p>
          <ul className="mt-2 grid gap-x-6 gap-y-1 text-[11px] leading-relaxed text-brand-100/70 sm:grid-cols-2 lg:grid-cols-3">
            {openFlags.map((flag) => (
              <li key={flag.flag}>
                <span className="font-semibold text-white/85">{flag.flag}:</span> {flag.defaultAssumption}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-brand-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Placeholder legal copy — see{" "}
            <Link href="/terms" className="underline hover:text-white">
              Terms
            </Link>
            ,{" "}
            <Link href="/privacy" className="underline hover:text-white">
              Privacy
            </Link>{" "}
            and{" "}
            <Link href="/refund" className="underline hover:text-white">
              Refund Policy
            </Link>
            .
          </p>
          <p>
            Package model: <span className="font-semibold text-white/85">{featureFlags.packageModel}</span> · Search limit:{" "}
            <span className="font-semibold text-white/85">
              {featureFlags.freeSearchLimit} / {featureFlags.freeSearchScope}
            </span>{" "}
            · Gateway: <span className="font-semibold text-white/85">{featureFlags.paymentGateway}</span>
          </p>
        </div>

        <nav aria-label="Footer quick links" className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-brand-100/50">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
