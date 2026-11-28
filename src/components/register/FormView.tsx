"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { CompanyForm, SupplierForm, WorkerForm } from "../forms/LeadForms";
import { dict, type Lang } from "@/content/i18n";
import type { RegisterPath } from "./paths";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Step 02 — the chosen path's form, with the card photo carried over. */
export default function FormView({ lang, path, onBack }: { lang: Lang; path: RegisterPath; onBack: () => void }) {
  const t = dict[lang].formView;
  const [nonce, setNonce] = useState(0);
  const reset = () => setNonce((n) => n + 1);

  const nextList = (dark: boolean) => (
    <ol className={`border-t ${dark ? "border-white/15" : "border-line"}`}>
      {path.next.map((step, i) => (
        <li
          key={step}
          className={`flex gap-4 border-b py-3.5 text-[0.9375rem] leading-relaxed ${dark ? "border-white/15 text-snow/85" : "border-line text-fg-2"}`}
        >
          <span className={`w-5 shrink-0 tabular-nums ${dark ? "text-snow/50" : "text-fg-3"}`}>{i + 1}</span>
          {step}
        </li>
      ))}
    </ol>
  );

  return (
    <main id="main" className="grid flex-1 bg-ink lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* ── visual column ───────────────────────── */}
      <aside className="relative h-64 overflow-hidden bg-night sm:h-80 lg:sticky lg:top-[4.5rem] lg:h-[calc(100svh-4.5rem)]">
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
        <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/40 to-night/10" />

        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-12">
          <button
            type="button"
            onClick={onBack}
            className="fv inline-flex items-center gap-2 self-start rounded-md bg-ink px-3.5 py-2 text-sm font-medium text-fg transition-colors hover:bg-ink-2"
            style={delay(0.1)}
          >
            <ArrowLeft aria-hidden className="size-4" /> {t.change}
          </button>

          <div>
            <p className="fv text-sm font-medium text-snow/70" style={delay(0.2)}>
              {path.audience}
            </p>
            <h1 className="fv display mt-2 text-[clamp(2rem,3.6vw,3.25rem)] text-snow" style={delay(0.26)}>
              {path.title}
            </h1>
            {path.sub && (
              <p lang="hi" className="fv mt-1 text-xl text-snow/80" style={delay(0.32)}>
                {path.sub}
              </p>
            )}

            <div className="fv mt-12 hidden lg:block" style={delay(0.4)}>
              <p className="mb-3 text-sm font-medium text-snow/60">{t.whatNext}</p>
              {nextList(true)}
            </div>
          </div>
        </div>
      </aside>

      {/* ── form column ─────────────────────────── */}
      <section aria-labelledby="form-title" className="px-5 py-10 sm:px-8 lg:px-14 lg:py-16 xl:px-20">
        <div className="max-w-2xl">
          <p className="fv text-sm text-fg-3" style={delay(0.15)}>
            {t.choosePath} <span aria-hidden className="mx-1.5">→</span>
            <span aria-current="step" className="font-medium text-fg">
              {t.yourDetails}
            </span>
          </p>

          <p className="fv eyebrow mt-8" style={delay(0.2)}>
            {path.formEyebrow}
          </p>
          <h2 id="form-title" className="fv display mt-2 text-[clamp(1.75rem,3vw,2.375rem)] text-fg" style={delay(0.26)}>
            {path.formTitle}
          </h2>
          {path.formSub && (
            <p lang="hi" className="fv mt-1 text-lg text-fg-3" style={delay(0.3)}>
              {path.formSub}
            </p>
          )}
          {path.formIntro && (
            <p className="fv mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-fg-2" style={delay(0.32)}>
              {path.formIntro}
            </p>
          )}

          <div className="fv mt-10 border-t border-line pt-8" style={delay(0.36)}>
            {path.key === "company" && <CompanyForm key={`c${nonce}`} lang={lang} onReset={reset} />}
            {path.key === "worker" && <WorkerForm key={`w${nonce}`} lang={lang} onReset={reset} />}
            {path.key === "supplier" && <SupplierForm key={`s${nonce}`} lang={lang} onReset={reset} />}
          </div>

          <div className="mt-12 lg:hidden">
            <p className="eyebrow mb-3">{t.whatNext}</p>
            {nextList(false)}
          </div>
        </div>
      </section>
    </main>
  );
}
