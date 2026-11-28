import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { dict, lp, type Lang } from "@/content/i18n";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

/**
 * Workers and partners, side by side with equal weight.
 * Work types are a plain list of large tap targets that open the form pre-filled.
 */
export default function WorkersPartners({ lang }: { lang: Lang }) {
  const w = dict[lang].workers;
  const p = dict[lang].partner;
  const work = dict[lang].form.options.work;
  // English page shows the Hindi name next to each work type, so Hindi-first workers recognise it.
  const hiWork = lang === "en" ? dict.hi.form.options.work : null;
  const wa = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(w.waText)}`;

  return (
    <section id="workers" aria-labelledby="workers-title" className="bg-ink">
      <div className="frame px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-t border-line py-16 lg:grid-cols-12 lg:gap-8 lg:py-28">
          {/* ── workers ─────────────────────────── */}
          <div className="lg:col-span-6">
            <div data-reveal>
              <p className="eyebrow">{w.label}</p>
              <h2 id="workers-title" className="display mt-3 text-[clamp(1.875rem,3.4vw,2.75rem)] text-fg">
                {w.title}
                {w.sub && (
                  <span lang="hi" className="mt-1 block text-[0.62em] font-medium text-fg-3">
                    {w.sub}
                  </span>
                )}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-fg-2">{w.text}</p>
            </div>

            <h3 className="mt-10 text-sm font-medium text-fg-3">{w.tilesLabel}</h3>
            <ul data-stagger className="mt-3 border-t border-line">
              {work.map((o, i) => (
                <li key={o.value} className="border-b border-line">
                  <Link
                    href={lp(`/register?work=${encodeURIComponent(o.value)}#find-work`, lang)}
                    className="group flex min-h-15 items-center justify-between gap-4 py-3 transition-colors hover:text-cta"
                  >
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-lg font-medium">{o.label}</span>
                      {hiWork && (
                        <span lang="hi" className="text-[0.9375rem] text-fg-3">
                          {hiWork[i].label}
                        </span>
                      )}
                    </span>
                    <ArrowRight aria-hidden className="size-4 shrink-0 text-fg-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-cta" />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[0.9375rem] text-fg-2">{w.points.join(" · ")}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={lp("/register#find-work", lang)} className="btn btn-cta">
                {w.cta} <ArrowRight aria-hidden className="size-4" />
              </Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <WhatsAppIcon className="size-5 text-whatsapp" /> {w.whatsapp}
              </a>
            </div>
            <p className="mt-4 text-sm text-fg-3">{w.note}</p>
          </div>

          {/* ── partners ────────────────────────── */}
          <div data-reveal className="lg:col-span-5 lg:col-start-8">
            <div className="flex h-full flex-col rounded-lg bg-navy p-7 text-snow sm:p-10">
              <p className="text-sm font-medium text-snow/60">{p.label}</p>
              <h2 className="display mt-3 text-[clamp(1.625rem,2.6vw,2.125rem)]">{p.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-snow/75">{p.text}</p>
              <ul className="mt-8 border-t border-white/15">
                {p.points.map((pt) => (
                  <li key={pt} className="border-b border-white/15 py-3.5 text-[0.9375rem] text-snow/90">
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <Link href={lp("/register#supply-manpower", lang)} className="btn btn-cta w-full sm:w-auto">
                  {p.cta} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
