import Image from "next/image";
import team from "@/assets/images/site-team.jpg";
import { dict, type Lang } from "@/content/i18n";
import { SectionTag } from "./Section";
import Words from "./Words";

/** Dark inset panel: the four steps on the left, a tall photo on the right. */
export default function Process({ lang }: { lang: Lang }) {
  const t = dict[lang].process;
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="px-3 sm:px-4">
      <div className="mx-auto max-w-[90rem] rounded-[1.25rem] bg-navy text-snow">
        <div className="frame grid gap-12 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">
          <div>
            <SectionTag n="02" label={t.label} dark />
            <Words
              as="h2"
              id="how-it-works-title"
              text={t.title}
              className="display mt-5 text-[clamp(2.25rem,4.4vw,3.5rem)]"
            />
            <p data-fade className="mt-5 max-w-md text-lg leading-relaxed text-snow/70">
              {t.intro}
            </p>
            <ol className="mt-10 lg:mt-14">
              {t.steps.map((s, i) => (
                <li key={s.title} data-fade className="grid grid-cols-[3rem_1fr] border-t border-white/12 py-5 lg:py-6">
                  <span className="pt-1 text-sm tabular-nums text-snow/50">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl tracking-tight">{s.title}</h3>
                    <p className="mt-1.5 max-w-md text-[0.9375rem] leading-relaxed text-snow/65">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div data-img className="relative min-h-80 overflow-hidden rounded-2xl bg-night lg:min-h-full">
            <Image src={team} alt="Site team in safety gear" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
