import { dict, type Lang } from "@/content/i18n";
import Section from "./Section";

export default function About({ lang }: { lang: Lang }) {
  const t = dict[lang].about;
  return (
    <Section id="about" label={t.label} title={t.title} layout="split">
      <div data-reveal>
        <p className="text-xl leading-relaxed text-fg lg:text-[1.625rem] lg:leading-[1.5]">{t.p1}</p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-2">{t.p2}</p>
      </div>

      <div data-reveal className="mt-14">
        <p className="eyebrow">{t.locations}</p>
        <ul className="mt-4 border-t border-line">
          <li className="flex items-center justify-between gap-6 border-b border-line py-5">
            <span>
              <span className="block text-xl font-semibold text-fg">{t.city}</span>
              <span className="mt-0.5 block text-sm text-fg-3">Karnataka</span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
              <span aria-hidden className="size-1.5 rounded-full bg-teal" />
              {t.cityStatus}
            </span>
          </li>
          <li className="grid gap-1 border-b border-line py-5 sm:grid-cols-[auto_1fr] sm:gap-8">
            <span className="text-xl font-semibold text-fg">{t.other}</span>
            <span className="text-[0.9375rem] leading-relaxed text-fg-2 sm:text-right">{t.otherText}</span>
          </li>
        </ul>
      </div>
    </Section>
  );
}
