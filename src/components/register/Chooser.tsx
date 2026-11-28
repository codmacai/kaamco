"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Building2, Handshake, HardHat, type LucideIcon } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import { track as trackEvent } from "@/lib/track";
import { getPaths, type PathKey } from "./paths";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const ICONS: Record<PathKey, LucideIcon> = { company: Building2, worker: HardHat, supplier: Handshake };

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
  const services = dict[lang].services.items;
  const paths = getPaths(lang);
  return (
    <Tag id={Tag === "main" ? "main" : "top"} aria-labelledby="hero-title" className="relative overflow-hidden bg-ink-2">
      {/* soft backdrop: dot grid + teal glow, decorative only */}
      <div aria-hidden className="dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-48 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(14_147_132/0.14),transparent)]"
      />

      <div className="frame relative px-5 pb-12 pt-10 sm:px-8 lg:px-12 lg:pb-16 lg:pt-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <p
              className="rv inline-flex items-center gap-2 rounded-full border border-teal/25 bg-ink px-3 py-1.5 text-[0.8125rem] font-semibold text-accent shadow-sm"
              style={delay(0)}
            >
              <span aria-hidden className="size-2 rounded-full bg-teal" />
              {t.eyebrow}
            </p>
            <h1 id="hero-title" className="rv display mt-5 text-[clamp(2.25rem,4.6vw,4rem)] text-fg" style={delay(0.06)}>
              {t.title[0]} <span className="text-accent">{t.title[1]}</span>
            </h1>
            <p className="rv mt-4 max-w-xl text-lg leading-relaxed text-fg-2" style={delay(0.12)}>
              {t.lead}
            </p>
          </div>

          {/* detail + service chips: desktop/tablet only, so phones see the three paths sooner */}
          <div className="rv hidden sm:block" style={delay(0.18)}>
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-fg-2">{t.meta}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={dict[lang].services.label}>
              {services.map((s) => (
                <li key={s.title} className="rounded-full border border-line bg-ink px-3 py-1.5 text-[0.8125rem] font-medium text-fg">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="sr-only">{t.cardsLabel}</h2>
        <ul className="mt-9 grid gap-4 md:grid-cols-3 lg:mt-12 lg:gap-6">
          {paths.map((p, i) => {
            const Icon = ICONS[p.key];
            return (
              <li key={p.key} className="rv" style={delay(0.24 + i * 0.08)}>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("cta_click", { audience: p.key });
                    onChoose(p.key);
                  }}
                  aria-label={`${p.audience}: ${p.cta}`}
                  className="card group flex h-full w-full flex-col overflow-hidden text-left transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  {/* photo — named so it morphs into the form page */}
                  <span className="relative block h-40 overflow-hidden bg-ink-3 sm:h-44" style={{ viewTransitionName: `kc-photo-${p.key}` }}>
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      loading="eager"
                      placeholder="blur"
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ objectPosition: p.position }}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-night/45 to-transparent" />
                    <span className="absolute right-3 top-3 rounded-full bg-ink/95 px-3 py-1 text-[0.75rem] font-semibold text-fg shadow-sm">
                      {p.tag}
                    </span>
                  </span>

                  <span className="relative flex flex-1 flex-col px-6 pb-6 pt-10">
                    <span className="absolute -top-7 left-6 grid size-14 place-items-center rounded-xl bg-navy text-snow shadow-lg ring-4 ring-ink">
                      <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                    </span>
                    <span className="eyebrow text-accent">{p.audience}</span>
                    <span className="display mt-1.5 block text-[1.625rem] text-fg">{p.title}</span>
                    {p.sub && (
                      <span lang="hi" className="mt-0.5 block text-lg font-medium text-fg-2">
                        {p.sub}
                      </span>
                    )}
                    <span className="mt-3 block text-[0.9375rem] leading-relaxed text-fg-2">{p.text}</span>
                    <span className="mt-auto block pt-6">
                      <span className="btn btn-cta w-full">
                        {p.cta}
                        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Tag>
  );
}
