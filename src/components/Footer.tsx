import type { CSSProperties } from "react";
import Link from "next/link";
import { dict, lp, type Lang } from "@/content/i18n";
import { legalPages, servicePages, site } from "@/content/site";
import Logo from "./Logo";

export default function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const tel = `tel:${site.contact.phone.replace(/\s/g, "")}`;
  const linkCls = "text-[0.9375rem] text-snow/80 transition-colors hover:text-snow";
  return (
    <footer className="overflow-hidden rounded-t-[1.25rem] bg-navy pb-20 text-snow/70 lg:pb-0">
      <div className="frame grid grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 sm:px-8 md:gap-12 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-20">
        <div className="col-span-2 lg:col-span-5">
          <Logo onDark className="h-10" />
          <p className="mt-6 max-w-xs text-[0.9375rem] leading-relaxed">{t.footer.blurb}</p>
          <ul className="mt-6 grid gap-2">
            <li>
              <a href={tel} className={linkCls}>
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className={linkCls}>
                WhatsApp
              </a>
            </li>
            <li className="text-[0.9375rem]">
              {site.city}, {site.region}
            </li>
          </ul>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="text-sm text-snow/50">{t.footer.explore}</p>
          <ul className="mt-4 grid gap-2.5">
            {t.nav.map((n) => (
              <li key={n.href}>
                <Link href={lp(n.href, lang)} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.services} className="lg:col-span-3">
          <p className="text-sm text-snow/50">{t.footer.services}</p>
          <ul className="mt-4 grid gap-2.5">
            {servicePages.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={lang === "en" ? `/services/${p.slug}` : lp(`/register?category=${encodeURIComponent(p.category)}#need-manpower`, lang)}
                  className={linkCls}
                >
                  {t.services.items[i].title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-2">
          <p className="text-sm text-snow/50">{t.footer.legal}</p>
          <ul className="mt-4 grid gap-2.5">
            {Object.entries(legalPages).map(([slug, title]) => (
              <li key={slug}>
                <Link href={`/legal/${slug}`} className={linkCls}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="frame px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-snow/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. {t.footer.rights}
          </p>
          <p>{site.tagline}</p>
        </div>
      </div>
      <div aria-hidden className="select-none overflow-hidden pb-6 pt-2">
        <div className="kc-marquee" style={{ "--dur": "40s" } as CSSProperties}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap pr-[0.3em] text-[clamp(5rem,17vw,15rem)] font-medium leading-[0.9] tracking-[-0.05em] text-snow">
              KAAM-CO<span className="text-cta">.</span>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
