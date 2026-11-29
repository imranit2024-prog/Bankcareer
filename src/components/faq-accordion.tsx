import { Accordion } from "@/components/accordion";
import { faqs, type Faq } from "@/config/content.config";
import { ConfigTag } from "@/components/ui";

export function FaqAccordion({
  groups,
  limit,
  className,
}: {
  groups?: Faq["group"][];
  limit?: number;
  className?: string;
}) {
  const items = (groups ? faqs.filter((f) => groups.includes(f.group)) : faqs).slice(0, limit);

  return (
    <div className={className}>
      <Accordion
        items={items.map((faq) => ({
          id: faq.id,
          title: faq.q,
          subtitle: `${faq.group} · FAQ`,
          meta: <ConfigTag label="placeholder copy" />,
          content: <p className="text-[13px] leading-relaxed text-ink-600">{faq.a}</p>,
        }))}
      />
    </div>
  );
}
