import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
      <ul data-stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-8">
        {t.items.map((s, i) => {
          const page = servicePages[i];
          // Service pages are English; Hindi visitors go straight to the request form.
          const href =
            lang === "en" ? `/services/${page.slug}` : lp(`/register?category=${encodeURIComponent(page.category)}#need-manpower`, lang);
          return (
            <li key={s.title}>
              <Link href={href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink-3">
                  <Image
                    src={servicePhotos[i]}
                    alt={alts[i]}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 flex items-start justify-between gap-4 text-lg font-semibold leading-snug text-fg">
                  {s.title}
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-fg-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{s.text}</p>
                <span className="sr-only">{lang === "en" ? t.details : t.request}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div data-reveal className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-fg-2">
          <span className="font-semibold text-fg">{t.general}.</span> {t.generalText}
        </p>
        <Link
          href={lp("/register#need-manpower", lang)}
          className="inline-flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold text-fg hover:text-cta"
        >
          {dict[lang].header.cta} <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
