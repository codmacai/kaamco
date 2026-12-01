import type { CSSProperties } from "react";
import { ClipboardCheck, Languages, LockKeyhole } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import { SectionTag } from "./Section";
import Words from "./Words";

const ICONS = [ClipboardCheck, LockKeyhole, Languages];
const OFFSETS = ["0px", "120px", "220px"];

/** "Why KAAM-CO": a statement that fills in as you scroll, then three rising cards. */
export default function Why({ lang }: { lang: Lang }) {
  const w = dict[lang].why;
  const items = dict[lang].trust.items.slice(1); // reviewed · confidential · bilingual
  return (
    <section aria-labelledby="why-title">
      <div className="frame px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pb-32 lg:pt-32">
        <SectionTag n="01" label={w.label} />
        <h2 id="why-title" className="sr-only">
          {w.label}
        </h2>
        <Words
          as="p"
          mode="scrub"
          text={w.statement}
          className="mt-6 max-w-4xl text-[clamp(1.625rem,3vw,2.5rem)] leading-[1.25] tracking-[-0.02em] text-fg"
        />

        <ul data-rise className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-20 lg:gap-6">
          {items.map((it, i) => {
            const Icon = ICONS[i];
            return (
              <li
                key={it.title}
                data-fade
                className="card flex min-h-60 flex-col justify-between p-6 lg:min-h-[22rem]"
                style={{ "--y": OFFSETS[i], "--d": `${i * 0.08}s` } as CSSProperties}
              >
                <div>
                  <Icon aria-hidden className="size-7 text-fg" strokeWidth={1.4} />
                  <h3 className="mt-5 text-2xl font-medium tracking-tight text-fg">{it.title}</h3>
                </div>
                <p className="mt-8 max-w-xs text-[0.9375rem] leading-relaxed text-fg-2">{it.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
