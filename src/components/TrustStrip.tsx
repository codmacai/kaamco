import { dict, type Lang } from "@/content/i18n";

/** Four plain facts under the hero (no invented numbers or logos). */
export default function TrustStrip({ lang }: { lang: Lang }) {
  const t = dict[lang].trust;
  return (
    <section aria-label={t.label} className="bg-ink">
      <div className="frame px-5 sm:px-8 lg:px-12">
        <ul data-stagger className="grid gap-x-8 gap-y-6 border-t border-line py-10 sm:grid-cols-2 lg:grid-cols-4 lg:py-12">
          {t.items.map((item) => (
            <li key={item.title}>
              <p className="font-medium text-fg">{item.title}</p>
              <p className="mt-1.5 max-w-64 text-[0.9375rem] leading-relaxed text-fg-3">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
