import { Plus } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import Section from "./Section";

/** Native <details> accordion — accessible and zero JavaScript. */
export default function Faq({ lang }: { lang: Lang }) {
  const t = dict[lang].faq;
  return (
    <Section id="faq" label={t.label} title={t.title}>
      <div className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-4">
        {t.items.map((f, i) => (
          <details key={f.q} name="faq" className="card group overflow-hidden open:border-teal/40" open={i === 0}>
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 transition-colors hover:bg-ink-2 sm:px-6 [&::-webkit-details-marker]:hidden">
              <span className="flex-1 font-display text-base font-bold text-fg lg:text-lg">{f.q}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-2 text-fg-2 transition-colors group-open:bg-teal group-open:text-snow">
                <Plus aria-hidden className="size-4 transition-transform duration-300 group-open:rotate-45" />
              </span>
            </summary>
            <p className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-fg-2 sm:px-6">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
