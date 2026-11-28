import { dict, lp, type Lang } from "@/content/i18n";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

export default function Header({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <div className="frame relative flex h-16 items-center justify-between gap-4 px-5 sm:px-8 lg:h-[4.5rem] lg:px-12">
        <a href={lp("/", lang)} aria-label={t.header.home} className="flex h-full shrink-0 items-center">
          <Logo className="h-8 lg:h-9" preload />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={lp(item.href, lang)}
              className="whitespace-nowrap text-[0.875rem] text-fg-2 transition-colors hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
