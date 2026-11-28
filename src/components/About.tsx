import { MapPin, Navigation } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import Section from "./Section";

export default function About({ lang }: { lang: Lang }) {
  const t = dict[lang].about;
  return (
    <Section id="about" label={t.label} title={t.title} tone="soft">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="font-display text-xl font-medium leading-relaxed text-fg lg:text-2xl lg:leading-relaxed">{t.p1}</p>
          <p className="mt-6 text-base leading-relaxed text-fg-2">{t.p2}</p>
        </div>

        <div>
          <p className="eyebrow text-fg-3">{t.locations}</p>
          <ul className="mt-4 grid gap-4">
            <li className="card flex items-center gap-5 p-5 lg:p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-snow">
                <MapPin aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <div className="flex-1">
                <p className="display text-2xl text-fg">{t.city}</p>
                <p className="mt-0.5 text-sm text-fg-3">Karnataka</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-[0.8125rem] font-semibold text-accent">
                <span aria-hidden className="size-1.5 rounded-full bg-teal" />
                {t.cityStatus}
              </span>
            </li>
            <li className="flex items-start gap-5 rounded-2xl border border-dashed border-line-strong p-5 lg:p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink-3 text-fg-2">
                <Navigation aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-fg">{t.other}</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-fg-2">{t.otherText}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
