import { ClipboardCheck, Languages, LockKeyhole, MapPin } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";

const ICONS = [MapPin, ClipboardCheck, LockKeyhole, Languages];

/** Navy band under the hero: four honest trust points (no invented numbers or logos). */
export default function TrustStrip({ lang }: { lang: Lang }) {
  const t = dict[lang].trust;
  return (
    <section aria-label={t.label} className="bg-navy text-snow">
      <ul className="frame grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <li key={item.title} className="flex gap-4 bg-navy px-5 py-6 sm:px-8 lg:px-8 lg:py-8">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/8 text-teal-light">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-display text-base font-bold">{item.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-snow/70">{item.text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
