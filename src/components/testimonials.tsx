import { Quote, Star } from "lucide-react";
import { testimonials } from "@/config/content.config";
import { ConfigTag } from "@/components/ui";
import { cn } from "@/lib/cn";

export function Testimonials() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {testimonials.map((item, index) => (
        <figure
          key={item.id}
          className={cn(
            "lift surface-card relative flex flex-col p-5",
            index === 1 && "md:-translate-y-2",
          )}
        >
          <Quote className="h-6 w-6 text-brand-100" />
          <div className="mt-2 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn("h-3.5 w-3.5", i < item.rating ? "fill-amber-glow text-amber-glow" : "text-ink-200")}
              />
            ))}
          </div>
          <blockquote className="mt-3 flex-1 text-[13.5px] leading-relaxed text-ink-700">“{item.quote}”</blockquote>
          <figcaption className="mt-4 flex items-center gap-2.5 border-t border-ink-100 pt-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-[12px] font-black text-brand-700">
              {item.name.replace("Placeholder Student ", "")}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-bold text-ink-900">{item.name}</span>
              <span className="block truncate text-[11px] text-ink-500">
                {item.role} · {item.exam}
              </span>
            </span>
            {index === 0 ? <ConfigTag label="sample quote" className="ml-auto" /> : null}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
