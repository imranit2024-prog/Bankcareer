import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-ink-100 bg-white p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
          <Compass className="h-6 w-6" />
        </span>
        <p className="metric mt-4 text-4xl font-black text-ink-950">404</p>
        <h1 className="mt-2 text-xl font-extrabold text-ink-900">That page is not part of the Public Website</h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
          Real note reading, MCQ attempts and live-class joining live in the Student Dashboard, which is outside this build. Try one
          of the public pages instead.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            { href: "/", label: "Home" },
            { href: "/exams", label: "Exams" },
            { href: "/packages", label: "Notes Collection" },
            { href: "/search", label: "Advanced search" },
            { href: "/preview/jaibb-p1-s1", label: "Free preview" },
            { href: "/contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-xl border border-ink-200 px-3.5 py-2 text-[12.5px] font-bold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/dashboard"
          className="focus-ring mt-5 inline-flex items-center gap-2 text-[12.5px] font-bold text-brand-700 hover:underline"
        >
          Go to the Dashboard handoff placeholder <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Container>
  );
}
