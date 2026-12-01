import type { CSSProperties } from "react";
import { dict, type Lang } from "@/content/i18n";
import CountUp from "./CountUp";
import { SectionTag } from "./Section";
import Words from "./Words";

/** Dark inset panel: who we are (fills in on scroll), honest count-up figures, who it's for, where we operate. */
export default function Stats({ lang }: { lang: Lang }) {
  const s = dict[lang].stats;
  const a = dict[lang].about;
  return (
    <section id="about" aria-labelledby="about-title" className="px-3 sm:px-4">
      <div className="mx-auto max-w-[90rem] rounded-[1.25rem] bg-navy text-snow">
        <div className="frame px-5 py-16 sm:px-10 lg:px-12 lg:py-24">
          <SectionTag n="04" label={s.label} dark />
          <h2 id="about-title" className="sr-only">
            {Array.isArray(a.title) ? a.title.join(" ") : a.title}
          </h2>
          <Words as="p" mode="scrub" text={a.p1} className="mt-6 max-w-4xl text-[clamp(1.625rem,3vw,2.5rem)] leading-[1.25] tracking-[-0.02em]" />
          <p data-fade className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-snow/60">
            {a.p2}
          </p>

          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 lg:mt-20 lg:grid-cols-4">
            {s.items.map((it, i) => (
              <li key={it.label} data-fade className="bg-navy p-4 sm:p-6 lg:p-8" style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
                <p className="flex items-center gap-2 text-sm text-snow/50">
                  <span aria-hidden className="size-1.5 rounded-full bg-cta" />({String(i + 1).padStart(2, "0")})
                </p>
                <CountUp
                  to={it.n}
                  prefix={it.prefix}
                  suffix={it.suffix}
                  className="mt-5 text-[clamp(2.5rem,5vw,4.5rem)] sm:mt-8 font-normal leading-none tracking-[-0.04em]"
                />
                <p className="mt-4 text-base sm:mt-6 sm:text-lg">{it.label}</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-snow/60 sm:text-[0.9375rem]">{it.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-8 border-t border-white/12 pt-8 lg:grid-cols-12">
            <p className="text-sm uppercase tracking-[0.12em] text-snow/50 lg:col-span-2">{s.segmentsLabel}</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem] text-snow/85 lg:col-span-10">
              {s.segments.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="text-sm uppercase tracking-[0.12em] text-snow/50 lg:col-span-2">{a.locations}</p>
            <ul className="flex flex-col gap-2 text-[0.9375rem] lg:col-span-10 lg:flex-row lg:gap-10">
              <li className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-teal-light" />
                {a.city} · <span className="text-teal-light">{a.cityStatus}</span>
              </li>
              <li className="text-snow/70">
                {a.other} — {a.otherText}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
