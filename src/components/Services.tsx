import Link from "next/link";
import { ArrowRight } from "lucide-react";
import cleaning from "@/assets/images/services/cleaning.jpg";
import shifting from "@/assets/images/services/shifting.jpg";
import warehouse from "@/assets/images/services/warehouse.jpg";
import facility from "@/assets/images/services/facility.jpg";
import { dict, lp, type Lang } from "@/content/i18n";
import { servicePages } from "@/content/site";
import Section from "./Section";
import ServicesSlider from "./ServicesSlider";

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
  const slides = t.items.map((s, i) => {
    const page = servicePages[i];
    // Service pages are English; Hindi visitors go straight to the request form.
    const href =
      lang === "en" ? `/services/${page.slug}` : lp(`/register?category=${encodeURIComponent(page.category)}#need-manpower`, lang);
    return { title: s.title, text: s.text, href, image: servicePhotos[i], alt: alts[i], n: String(i + 1).padStart(2, "0") };
  });
  return (
    <Section id="services" n="03" label={t.label} title={t.title} intro={t.intro} layout="split">
      <ServicesSlider
        slides={slides}
        linkLabel={lang === "en" ? t.details : t.request}
        prev={lang === "en" ? "Previous service" : "पिछली सेवा"}
        next={lang === "en" ? "Next service" : "अगली सेवा"}
      />
      <div data-fade className="card mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:p-8">
        <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-fg-2">
          <span className="font-medium text-fg">{t.general}.</span> {t.generalText}
        </p>
        <Link href={lp("/register#need-manpower", lang)} className="btn btn-cta shrink-0">
          {dict[lang].header.cta} <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
