import { dict, lp, type Lang } from "@/content/i18n";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

/** Floating pill navigation bar. */
export default function Header({ lang }: { lang: Lang }) {
  const t = dict[lang];
  // On-page sections in the pill; the three journeys live in the hero, CTA and mobile menu.
  const links = t.nav.filter((n) => n.href.startsWith("/#"));
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-2xl bg-ink/90 pl-4 pr-2 shadow-[0_1px_3px_rgb(11_31_58/0.06)] backdrop-blur-md lg:h-16 lg:pl-5">
        <a href={lp("/", lang)} aria-label={t.header.home} className="flex h-full shrink-0 items-center">
          <Logo className="h-7 lg:h-8" preload />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={lp(item.href, lang)}
              className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.875rem] text-fg-2 transition-colors hover:bg-ink-2 hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <LangSwitch lang={lang} />
          <a href={lp("/register#need-manpower", lang)} className="btn btn-cta hidden min-h-10 px-4 text-[0.875rem] sm:inline-flex">
            {t.header.cta}
          </a>
          <MobileNav lang={lang} />
        </div>
      </div>
    </header>
  );
}
