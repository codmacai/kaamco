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
      <div className="frame px-5 pb-14 pt-10 sm:px-8 lg:px-12 lg:pb-20 lg:pt-14">
        <p className="rv eyebrow" style={delay(0)}>
          {t.eyebrow}
        </p>
        <div className="mt-4 grid gap-5 lg:mt-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 id="hero-title" className="rv display text-[clamp(2.5rem,5.6vw,4.5rem)] text-fg lg:col-span-8" style={delay(0.05)}>
            {t.title[0]} <br className="hidden sm:block" />
            {t.title[1]}
          </h1>
          <p className="rv max-w-md text-lg leading-relaxed text-fg-2 lg:col-span-4 lg:pb-2" style={delay(0.1)}>
            {t.lead}
          </p>
        </div>

        <h2 className="sr-only">{t.cardsLabel}</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-12 lg:gap-8">
          {paths.map((p, i) => (
            <li key={p.key} className="rv" style={delay(0.18 + i * 0.07)}>
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", { audience: p.key });
                  onChoose(p.key);
                }}
                aria-label={`${p.audience}: ${p.cta}`}
                className="group flex h-full w-full flex-col text-left"
              >
                {/* photo — named so it morphs into the form page */}
                <span
                  className="relative block aspect-[16/10] overflow-hidden rounded-lg bg-ink-3"
                  style={{ viewTransitionName: `kc-photo-${p.key}` }}
                >
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    loading="eager"
                    placeholder="blur"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: p.position }}
                  />
                </span>

                <span className="mt-5 block text-sm font-medium text-fg-3">{p.audience}</span>
                <span className="display mt-1.5 block text-[1.75rem] text-fg">{p.title}</span>
                {p.sub && (
                  <span lang="hi" className="mt-0.5 block text-lg text-fg-3">
                    {p.sub}
                  </span>
                )}
                <span className="mt-3 block max-w-sm text-[0.9375rem] leading-relaxed text-fg-2">{p.text}</span>
                <span className="mt-auto block pt-6">
                  <span className="btn btn-cta max-md:w-full">
                    {p.cta}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Tag>
  );
}
