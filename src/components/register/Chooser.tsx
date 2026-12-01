"use client";

import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import { track as trackEvent } from "@/lib/track";
import Words from "../Words";
import { getPaths, type PathKey } from "./paths";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

// Short labels so all three buttons fit one row on small phones.
const SHORT: Record<Lang, Record<PathKey, string>> = {
  en: { company: "Need manpower", worker: "Find work", supplier: "Supply manpower" },
  hi: { company: "कामगार चाहिए", worker: "काम चाहिए", supplier: "कामगार सप्लाई" },
};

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
        {/* Three equal options as small buttons in one row. */}
        <ul className="mx-auto mt-6 grid max-w-sm grid-cols-3 gap-2 sm:mt-9 sm:flex sm:max-w-none sm:justify-center sm:gap-3">
          {paths.map((p, i) => (
            <li key={p.key} className="rv" style={delay(0.45 + i * 0.08)}>
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", { audience: p.key });
                  onChoose(p.key);
                }}
                aria-label={`${p.audience}: ${p.cta}`}
                className="btn btn-cta h-full w-full min-h-12 rounded-2xl px-2 text-[0.8125rem] leading-tight sm:rounded-full sm:px-6 sm:text-[0.9375rem]"
              >
                <span className="sm:hidden">{SHORT[lang][p.key]}</span>
                <span className="hidden sm:inline">{p.title}</span>
                <ArrowRight aria-hidden className="hidden size-4 sm:block" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Tag>
  );
}
