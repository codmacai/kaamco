import { dict, type Lang } from "@/content/i18n";
import Section from "./Section";

export default function Process({ lang }: { lang: Lang }) {
  const t = dict[lang].process;
  return (
    <Section id="how-it-works" label={t.label} title={t.title} intro={t.intro}>
      <ol data-stagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((s, i) => (
          <li key={s.title} className="border-t border-fg pt-5">
            <span className="text-sm font-medium tabular-nums text-fg-3">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-8 text-lg font-semibold text-fg lg:mt-12">{s.title}</h3>
            <p className="mt-2 max-w-72 text-[0.9375rem] leading-relaxed text-fg-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
