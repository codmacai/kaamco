import Link from "next/link";
import { dict, lp, type Lang } from "@/content/i18n";
import { SectionTag } from "./Section";
import Words from "./Words";

/** Closing call to action: centred heading and the three journeys as pills. */
export default function CtaBand({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <section aria-labelledby="cta-title">
      <div className="frame px-5 pb-20 pt-4 text-center sm:px-8 lg:px-12 lg:pb-32">
        <SectionTag n="08" label={t.cta.label} />
        <Words as="h2" id="cta-title" text={t.cta.title} className="display mx-auto mt-5 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] text-fg" />
        <p data-fade className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-fg-2">
          {t.cta.text}
        </p>
        <div data-fade className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Link href={lp("/register#need-manpower", lang)} className="btn btn-cta">
            {t.paths.company.cta}
          </Link>
          <Link href={lp("/register#find-work", lang)} className="btn btn-white">
            {t.paths.worker.cta}
          </Link>
          <Link href={lp("/register#supply-manpower", lang)} className="btn btn-white">
            {t.paths.supplier.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
