import { Plus } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import Section from "./Section";

/** Native <details> accordion — accessible and zero JavaScript. */
export default function Faq({ lang }: { lang: Lang }) {
  const t = dict[lang].faq;
  return (
    <Section id="faq" label={t.label} title={t.title} layout="split">
      <div data-stagger className="border-t border-line">
        {t.items.map((f, i) => (
          <details key={f.q} name="faq" className="group border-b border-line" open={i === 0}>
            <summary className="flex min-h-16 cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <span className="text-lg font-medium leading-snug text-fg">{f.q}</span>
              <Plus
                aria-hidden
                className="mt-1 size-5 shrink-0 text-fg-3 transition-transform duration-300 group-open:rotate-45 group-open:text-fg"
              />
            </summary>
            <p className="max-w-2xl pb-6 pr-10 text-base leading-relaxed text-fg-2">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
