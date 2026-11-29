"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export type AccordionItem = { id: string; title: string; subtitle?: string; meta?: ReactNode; content: ReactNode };

export function Accordion({
  items,
  defaultOpenId,
  className,
  allowMultiple = false,
}: {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  className?: string;
  allowMultiple?: boolean;
}) {
  const [open, setOpen] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) return isOpen ? prev.filter((x) => x !== id) : [...prev, id];
      return isOpen ? [] : [id];
    });

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        return (
          <div
            key={item.id}
            className={cn(
              "surface-card overflow-hidden transition",
              isOpen ? "border-brand-200 ring-1 ring-brand-100" : "hover:border-ink-200",
            )}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="focus-ring flex w-full items-start justify-between gap-4 px-4 py-4 text-left sm:px-5"
            >
              <span className="min-w-0">
                <span className="block text-sm font-bold text-ink-900 sm:text-[15px]">{item.title}</span>
                {item.subtitle ? <span className="mt-1 block text-xs leading-relaxed text-ink-500">{item.subtitle}</span> : null}
              </span>
              <span className="flex shrink-0 items-center gap-3">
                {item.meta}
                <ChevronDown
                  className={cn("h-4 w-4 text-ink-400 transition-transform duration-200", isOpen && "rotate-180 text-brand-600")}
                />
              </span>
            </button>
            <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <div className="border-t border-ink-100 px-4 py-4 sm:px-5">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
