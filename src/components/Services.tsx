import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import cleaning from "@/assets/images/services/cleaning.jpg";
import shifting from "@/assets/images/services/shifting.jpg";
import warehouse from "@/assets/images/services/warehouse.jpg";
import facility from "@/assets/images/services/facility.jpg";
import { dict, lp, type Lang } from "@/content/i18n";
import { servicePages } from "@/content/site";
import Section from "./Section";

// Same order as dict.services.items and servicePages
export const servicePhotos = [cleaning, shifting, warehouse, facility];
const alts = [
  "Housekeeping staff cleaning an office window",
  "Cartons stacked for an office move",
  "Warehouse aisle with workers in hi-vis vests",
  "Technician carrying out facility support work",
];

export default function Services({ lang }: { lang: Lang }) {
  const t = dict[lang].services;
  return (
    <Section id="services" label={t.label} title={t.title} intro={t.intro}>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
        {t.items.map((s, i) => {
          const page = servicePages[i];
          // Service pages are English; Hindi visitors go straight to the request form.
          const href =
            lang === "en" ? `/services/${page.slug}` : lp(`/register?category=${encodeURIComponent(page.category)}#need-manpower`, lang);
          return (
            <li key={s.title}>
              <Link
                href={href}
                className="card group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
                  <Image
                    src={servicePhotos[i]}
                    alt={alts[i]}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 grid size-9 place-items-center rounded-lg bg-ink/95 font-display text-sm font-bold text-fg shadow-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold leading-snug text-fg">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{s.text}</p>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-[0.9375rem] font-semibold text-accent">
                    {lang === "en" ? t.details : t.request}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-dashed border-line-strong bg-ink-2 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-soft text-accent">
          <Plus aria-hidden className="size-5" />
        </span>
        <p className="text-[0.9375rem] leading-relaxed text-fg-2">
          <span className="font-display font-bold text-fg">{t.general}.</span> {t.generalText}{" "}
          <Link href={lp("/register#need-manpower", lang)} className="font-semibold text-accent underline underline-offset-2">
            {dict[lang].header.cta}
          </Link>
        </p>
      </div>
    </Section>
  );
}
