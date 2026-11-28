import { ArrowRight } from "lucide-react";
import { dict, lp, type Lang } from "@/content/i18n";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

export default function Header({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-md">
      <div className="frame relative flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <a href={lp("/", lang)} aria-label={t.header.home} className="flex h-full shrink-0 items-center">
          <Logo className="h-8 lg:h-9" preload />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={lp(item.href, lang)}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-[0.875rem] font-medium text-fg-2 transition-colors hover:bg-ink-2 hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} />
          <a href={lp("/register#need-manpower", lang)} className="btn btn-cta hidden min-h-11 px-4 text-[0.875rem] sm:inline-flex">
            {t.header.cta}
            <ArrowRight aria-hidden className="size-4" />
          </a>
          <MobileNav lang={lang} />
        </div>
      </div>
    </header>
  );
}
