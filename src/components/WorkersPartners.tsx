import Link from "next/link";
import { ArrowRight, Building2, Check, Package, SprayCan, Truck, Users, type LucideIcon } from "lucide-react";
import { dict, lp, type Lang } from "@/content/i18n";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

// Same order as OPTION_VALUES.work
const WORK_ICONS: LucideIcon[] = [SprayCan, Truck, Package, Building2, Users];

/**
 * Worker-friendly block (Theme 4): work-type tiles that open the registration form pre-filled,
 * a WhatsApp chat button, and an equal-weight partner card for contractors.
 */
export default function WorkersPartners({ lang }: { lang: Lang }) {
  const w = dict[lang].workers;
  const p = dict[lang].partner;
  const work = dict[lang].form.options.work;
  // English page shows the Hindi name under each tile, so Hindi-first workers recognise it.
  const hiWork = lang === "en" ? dict.hi.form.options.work : null;
  const wa = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(w.waText)}`;

  return (
    <section id="workers" aria-labelledby="workers-title" className="bg-ink-2">
      <div className="frame grid gap-6 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-8 lg:px-12 lg:py-24">
        {/* ── workers ─────────────────────────── */}
        <div className="card p-6 sm:p-8 lg:p-10">
          <p className="eyebrow flex items-center gap-3 text-accent">
            <span aria-hidden className="h-0.5 w-8 rounded-full bg-teal" />
            {w.label}
          </p>
          <h2 id="workers-title" className="display mt-4 text-[clamp(2rem,3.4vw,2.75rem)] text-fg">
            {w.title}
            {w.sub && (
              <span lang="hi" className="mt-1 block text-[0.7em] font-semibold text-fg-2">
                {w.sub}
              </span>
            )}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-2">{w.text}</p>

          <h3 className="mt-8 text-[0.9375rem] font-semibold text-fg">{w.tilesLabel}</h3>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {work.map((o, i) => {
              const Icon = WORK_ICONS[i];
              return (
                <li key={o.value}>
                  <Link
                    href={lp(`/register?work=${encodeURIComponent(o.value)}#find-work`, lang)}
                    className="group flex h-full min-h-24 flex-col justify-between gap-3 rounded-xl border border-line-strong bg-ink p-4 transition-colors hover:border-teal hover:bg-teal-soft"
                  >
                    <span className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-lg bg-teal-soft text-accent transition-colors group-hover:bg-teal group-hover:text-snow">
                        <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                      </span>
                      <ArrowRight aria-hidden className="size-4 text-fg-3 transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                    </span>
                    <span>
                      <span className="block text-[0.9375rem] font-bold leading-snug text-fg">{o.label}</span>
                      {hiWork && (
                        <span lang="hi" className="block text-sm text-fg-2">
                          {hiWork[i].label}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {w.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2 text-[0.9375rem] font-medium text-fg">
                <span className="grid size-5 place-items-center rounded-full bg-teal text-snow">
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {pt}
              </li>
            ))}
          </ul>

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
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-navy p-6 text-snow sm:p-8 lg:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(95_212_196/0.22),transparent)]"
          />
          <p className="eyebrow flex items-center gap-3 text-teal-light">
            <span aria-hidden className="h-0.5 w-8 rounded-full bg-teal-light" />
            {p.label}
          </p>
          <h2 className="display mt-4 text-[clamp(1.75rem,2.8vw,2.25rem)]">{p.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-snow/75">{p.text}</p>
          <ul className="mt-6 grid gap-3">
            {p.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-[0.9375rem]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal-light text-navy">
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {pt}
              </li>
            ))}
          </ul>
          <div className="relative mt-auto pt-8">
            <Link href={lp("/register#supply-manpower", lang)} className="btn btn-cta w-full sm:w-auto">
              {p.cta} <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
