"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, Check } from "lucide-react";
import { CompanyForm, SupplierForm, WorkerForm } from "../forms/LeadForms";
import { dict, type Lang } from "@/content/i18n";
import type { RegisterPath } from "./paths";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Step 02 — the chosen path's form, with the card photo carried over. */
export default function FormView({ lang, path, onBack }: { lang: Lang; path: RegisterPath; onBack: () => void }) {
  const t = dict[lang].formView;
  const [nonce, setNonce] = useState(0);
  const reset = () => setNonce((n) => n + 1);

  return (
    <main
      id="main"
      className="grid flex-1 bg-ink-2 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      {/* ── visual column ───────────────────────── */}
      <aside className="relative h-60 overflow-hidden bg-night sm:h-80 lg:sticky lg:top-20 lg:h-[calc(100svh-5rem)]">
        <span className="absolute inset-0" style={{ viewTransitionName: `kc-photo-${path.key}` }}>
          <Image
            src={path.image}
            alt={path.alt}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
            style={{ objectPosition: path.position }}
          />
        </span>
        <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/25" />

        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-10">
          <button
            type="button"
            onClick={onBack}
            className="fv inline-flex items-center gap-2 self-start rounded-lg border border-white/30 bg-navy/50 px-4 py-2.5 text-sm font-semibold text-snow backdrop-blur-md transition-colors hover:border-snow"
            style={delay(0.1)}
          >
            <ArrowLeft aria-hidden className="size-4" /> {t.change}
          </button>

          <div>
            <p className="fv eyebrow text-teal-light" style={delay(0.2)}>
              {path.audience}
            </p>
            <h1
              className="fv display mt-3 text-[clamp(2rem,3.6vw,3.5rem)] text-snow"
              style={delay(0.28)}
            >
              {path.title}
            </h1>
            {path.sub && (
              <p lang="hi" className="fv mt-1 text-xl font-medium text-snow/85" style={delay(0.34)}>
                {path.sub}
              </p>
            )}

            <div className="fv mt-10 hidden lg:block" style={delay(0.42)}>
              <p className="eyebrow text-snow/70">{t.whatNext}</p>
              <ol className="mt-4 grid gap-2">
                {path.next.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 rounded-xl bg-white/8 px-4 py-3.5 text-sm leading-relaxed text-snow/90 backdrop-blur-sm">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal-light font-display text-xs font-bold text-navy">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </aside>

      {/* ── form column ─────────────────────────── */}
      <section aria-labelledby="form-title" className="relative px-4 py-8 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
        <ol className="fv flex items-center gap-3 text-xs" aria-label={t.progress} style={delay(0.15)}>
          <li className="flex items-center gap-2 text-fg-3">
            <span className="grid size-6 place-items-center rounded-full bg-teal text-snow">
              <Check aria-hidden className="size-3.5" strokeWidth={3} />
            </span>
            {t.choosePath}
          </li>
          <li aria-hidden className="h-px w-10 bg-line-strong" />
          <li aria-current="step" className="flex items-center gap-2 font-semibold text-fg">
            <span className="grid size-6 place-items-center rounded-full border-2 border-teal font-bold text-accent">2</span>
            {t.yourDetails}
          </li>
        </ol>

        <p className="fv eyebrow mt-8 text-accent" style={delay(0.22)}>
          {path.formEyebrow}
        </p>
        <h2
          id="form-title"
          className="fv display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] text-fg"
          style={delay(0.28)}
        >
          {path.formTitle}
        </h2>
        {path.formSub && (
          <p lang="hi" className="fv mt-1 text-lg font-medium text-fg-2" style={delay(0.32)}>
            {path.formSub}
          </p>
        )}
        {path.formIntro && (
          <p className="fv mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-fg-2" style={delay(0.34)}>
            {path.formIntro}
          </p>
        )}

        <div className="fv card mt-7 p-5 sm:p-8 lg:p-10" style={delay(0.38)}>
          {path.key === "company" && <CompanyForm key={`c${nonce}`} lang={lang} onReset={reset} />}
          {path.key === "worker" && <WorkerForm key={`w${nonce}`} lang={lang} onReset={reset} />}
          {path.key === "supplier" && <SupplierForm key={`s${nonce}`} lang={lang} onReset={reset} />}
        </div>

        <p className="eyebrow mt-8 text-fg-3 lg:hidden">{t.whatNext}</p>
        <ol className="mt-3 grid gap-2 lg:hidden">
          {path.next.map((step, i) => (
            <li key={step} className="flex items-start gap-3 rounded-xl border border-line bg-ink px-4 py-3 text-sm leading-relaxed text-fg-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal-soft font-display text-xs font-bold text-accent">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
