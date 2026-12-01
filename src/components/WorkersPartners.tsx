import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import worker from "@/assets/images/worker-concrete.jpg";
import { dict, lp, type Lang } from "@/content/i18n";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";
import Section from "./Section";

/** Workers (large white card with photo) and partners (navy card), equal weight. */
export default function WorkersPartners({ lang }: { lang: Lang }) {
  const w = dict[lang].workers;
  const p = dict[lang].partner;
  const work = dict[lang].form.options.work;
  // English page shows the Hindi name next to each work type, so Hindi-first workers recognise it.
  const hiWork = lang === "en" ? dict.hi.form.options.work : null;
  const wa = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(w.waText)}`;

  return (
    <Section id="workers" n="05" label={w.label} title={w.title} intro={w.text} layout="split">
      <div data-fade className="card grid gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
        <div className="flex flex-col">
          {w.sub && (
            <p lang="hi" className="text-2xl text-fg-3">
              {w.sub}
            </p>
          )}
          <h3 className="mt-6 text-sm text-fg-3">{w.tilesLabel}</h3>
          <ul className="mt-3 border-t border-line">
            {work.map((o, i) => (
              <li key={o.value} className="border-b border-line">
                <Link
                  href={lp(`/register?work=${encodeURIComponent(o.value)}#find-work`, lang)}
                  className="group flex min-h-15 items-center justify-between gap-4 py-3 transition-colors hover:text-cta"
                >
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-xl tracking-tight">{o.label}</span>
                    {hiWork && (
                      <span lang="hi" className="text-[0.9375rem] text-fg-3">
                        {hiWork[i].label}
                      </span>
                    )}
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink-2 transition-colors group-hover:bg-cta group-hover:text-snow">
                    <ArrowRight aria-hidden className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] text-fg-2">{w.points.join(" · ")}</p>
          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
            <Link href={lp("/register#find-work", lang)} className="btn btn-cta">
              {w.cta} <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon className="size-5 text-whatsapp" /> {w.whatsapp}
            </a>
          </div>
          <p className="mt-4 text-sm text-fg-3">{w.note}</p>
        </div>
        <div data-img className="relative min-h-72 overflow-hidden rounded-xl bg-ink-3 lg:min-h-full">
          <Image src={worker} alt="Worker in hi-vis gear on site" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_25%]" />
        </div>
      </div>

      <div data-fade className="mt-4 grid gap-8 rounded-2xl bg-navy p-7 text-snow sm:p-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:p-12">
        <div className="lg:col-span-5">
          <p className="text-sm text-snow/60">{p.label}</p>
          <h3 className="display mt-3 text-[clamp(1.75rem,3vw,2.5rem)]">{p.title}</h3>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-snow/70">{p.text}</p>
        </div>
        <ul className="border-t border-white/15 lg:col-span-4">
          {p.points.map((pt) => (
            <li key={pt} className="border-b border-white/15 py-3 text-[0.9375rem] text-snow/85">
              {pt}
            </li>
          ))}
        </ul>
        <div className="lg:col-span-3 lg:text-right">
          <Link href={lp("/register#supply-manpower", lang)} className="btn btn-cta w-full whitespace-nowrap lg:w-auto">
            {p.cta}
          </Link>
        </div>
      </div>
    </Section>
  );
}
