import { dict, type Lang } from "@/content/i18n";
import Section from "./Section";

export default function Process({ lang }: { lang: Lang }) {
  const t = dict[lang].process;
  return (
    <Section id="how-it-works" label={t.label} title={t.title} intro={t.intro}>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {/* connecting rule behind the numbers (desktop) */}
        <span aria-hidden className="absolute left-7 right-7 top-7 hidden h-px bg-line-strong lg:block" />
        {t.steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 lg:block">
            <span className="relative grid size-14 shrink-0 place-items-center rounded-full border-4 border-ink bg-teal font-display text-lg font-bold text-snow shadow-card">
              {i + 1}
            </span>
            <div className="lg:mt-6">
              <h3 className="font-display text-lg font-bold text-fg">{s.title}</h3>
              <p className="mt-2 max-w-64 text-[0.9375rem] leading-relaxed text-fg-2">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
