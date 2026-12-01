"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import { track as trackEvent } from "@/lib/track";
import { getPaths, type PathKey } from "./paths";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Hero: headline plus three equal-weight paths — Hire Manpower, Find Work, Become a Partner. */
export default function Chooser({
  lang,
  onChoose,
  as: Tag = "main",
}: {
  lang: Lang;
  onChoose: (k: PathKey) => void;
  as?: "main" | "section";
}) {
  const t = dict[lang].hero;
  const paths = getPaths(lang);
  return (
    <Tag id={Tag === "main" ? "main" : "top"} aria-labelledby="hero-title" className="bg-ink">
      <div className="frame px-5 pb-12 pt-6 sm:px-8 sm:pt-10 md:pb-14 lg:px-12 lg:pb-20 lg:pt-14">
        <p className="rv eyebrow" style={delay(0)}>
          {t.eyebrow}
        </p>
        <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-5 lg:mt-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 id="hero-title" className="rv display text-[clamp(2.25rem,5.6vw,4.5rem)] text-fg lg:col-span-8" style={delay(0.05)}>
            {t.title[0]} <br className="hidden sm:block" />
            {t.title[1]}
          </h1>
          <p className="rv kc-lead max-w-md text-base leading-relaxed text-fg-2 sm:text-lg lg:col-span-4 lg:pb-2" style={delay(0.1)}>
            {t.lead}
          </p>
        </div>

        <h2 className="sr-only">{t.cardsLabel}</h2>
        {/* Phones: three compact rows that fit on one screen. Tablet/desktop: three equal columns. */}
        <ul className="mt-6 grid gap-2.5 sm:mt-10 md:grid-cols-3 md:gap-6 lg:mt-12 lg:gap-8">
          {paths.map((p, i) => (
            <li key={p.key} className="rv" style={delay(0.18 + i * 0.07)}>
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", { audience: p.key });
                  onChoose(p.key);
                }}
                aria-label={`${p.audience}: ${p.cta}`}
                className="group flex h-full w-full items-center gap-3 rounded-lg border border-line-strong p-2.5 pr-3 text-left transition-colors active:bg-ink-2 md:flex-col md:items-stretch md:gap-0 md:rounded-none md:border-0 md:p-0 md:active:bg-transparent"
              >
                {/* photo — named so it morphs into the form page */}
                <span
                  className="relative block size-16 shrink-0 overflow-hidden rounded-md bg-ink-3 md:aspect-[16/10] md:size-auto md:w-full md:rounded-lg"
                  style={{ viewTransitionName: `kc-photo-${p.key}` }}
                >
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    loading="eager"
                    placeholder="blur"
                    sizes="(min-width: 768px) 33vw, 128px"
                    className="object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.03]"
                    style={{ objectPosition: p.position }}
                  />
                </span>

                <span className="flex min-w-0 flex-1 flex-col md:mt-5">
                  <span className="block text-[0.8125rem] font-medium text-fg-3 md:text-sm">{p.audience}</span>
                  <span className="display mt-0.5 block text-[1.1875rem] text-fg md:mt-1.5 md:text-[1.75rem]">{p.title}</span>
                  {p.sub && (
                    <span lang="hi" className="block text-[0.875rem] leading-snug text-fg-3 md:mt-0.5 md:text-lg">
                      {p.sub}
                    </span>
                  )}
                  <span className="mt-3 hidden max-w-sm text-[0.9375rem] leading-relaxed text-fg-2 md:block">{p.text}</span>
                  <span className="mt-auto hidden pt-6 md:block">
                    <span className="btn btn-cta">
                      {p.cta}
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </span>

                {/* phone-only action arrow */}
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-md bg-cta text-snow md:hidden">
                  <ArrowRight className="size-5" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Tag>
  );
}
