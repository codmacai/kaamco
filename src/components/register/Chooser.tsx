"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import { track as trackEvent } from "@/lib/track";
import Words from "../Words";
import { getPaths, type PathKey } from "./paths";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Hero: centred headline plus three equal-weight paths — Hire Manpower, Find Work, Become a Partner. */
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
    <Tag id={Tag === "main" ? "main" : "top"} aria-labelledby="hero-title">
      <div className="frame px-5 pb-4 pt-6 text-center sm:px-8 sm:pt-14 lg:px-12 lg:pt-20">
        <p className="rv tag" style={delay(0)}>
          {t.eyebrow}
        </p>
        <Words
          as="h1"
          id="hero-title"
          mode="load"
          breakLines
          text={t.title}
          delay={0.05}
          className="display mx-auto mt-4 max-w-5xl text-[clamp(2.4rem,6.4vw,5.25rem)] text-fg sm:mt-6"
        />
        <p className="rv kc-lead mx-auto mt-4 max-w-xl text-base leading-relaxed text-fg-2 sm:mt-6 sm:text-lg" style={delay(0.35)}>
          {t.lead}
        </p>

        <h2 className="sr-only">{t.cardsLabel}</h2>
        {/* Three equal options; compact so all three fit the first screen on phones. */}
        <ul className="mx-auto mt-6 grid max-w-6xl gap-2.5 text-left sm:mt-10 md:grid-cols-3 md:gap-4 lg:mt-12">
          {paths.map((p, i) => (
            <li key={p.key} className="rv" style={delay(0.45 + i * 0.08)}>
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", { audience: p.key });
                  onChoose(p.key);
                }}
                aria-label={`${p.audience}: ${p.cta}`}
                className="group flex h-full w-full items-center gap-3 rounded-2xl bg-ink p-2.5 pr-3 text-left transition-shadow duration-300 hover:shadow-[0_10px_30px_-12px_rgb(11_31_58/0.25)] lg:gap-4 lg:p-3 lg:pr-4"
              >
                {/* photo — named so it morphs into the form page */}
                <span
                  className="relative block size-16 shrink-0 overflow-hidden rounded-xl bg-ink-3 lg:size-20"
                  style={{ viewTransitionName: `kc-photo-${p.key}` }}
                >
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    loading="eager"
                    placeholder="blur"
                    sizes="160px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{ objectPosition: p.position }}
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="block text-[0.8125rem] text-fg-3">{p.audience}</span>
                  <span className="mt-0.5 block text-[1.1875rem] font-medium leading-snug tracking-tight text-fg lg:text-xl">{p.title}</span>
                  {p.sub && (
                    <span lang="hi" className="block text-[0.875rem] leading-snug text-fg-3">
                      {p.sub}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-cta text-snow transition-transform duration-300 group-hover:-rotate-45"
                >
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
