import { Plus } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import Section from "./Section";

/** Native <details> accordion in white rounded cards — accessible, zero JavaScript. */
export default function Faq({ lang }: { lang: Lang }) {
  const t = dict[lang].faq;
  return (
    <Section id="faq" n="06" label={t.label} title={t.title} layout="side">
      <div className="grid gap-2.5">
        {t.items.map((f, i) => (
          <details key={f.q} name="faq" data-fade className="kc-acc group rounded-2xl bg-ink" open={i === 0}>
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 sm:px-6 [&::-webkit-details-marker]:hidden">
              <span className="text-lg leading-snug tracking-tight text-fg">{f.q}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-2 transition-colors group-open:bg-navy group-open:text-snow">
                <Plus aria-hidden className="size-4 transition-transform duration-300 group-open:rotate-45" />
              </span>
            </summary>
            <p className="max-w-2xl px-5 pb-6 text-base leading-relaxed text-fg-2 sm:px-6">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
