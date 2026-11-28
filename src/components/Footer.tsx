import Link from "next/link";
import { Phone } from "lucide-react";
import { dict, lp, type Lang } from "@/content/i18n";
import { legalPages, servicePages, site } from "@/content/site";
import { WhatsAppIcon } from "./icons";
import Logo from "./Logo";

export default function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const tel = `tel:${site.contact.phone.replace(/\s/g, "")}`;
  return (
    <footer className="bg-navy pb-20 text-snow/75 xl:pb-0">
      <div className="frame grid gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-12 lg:py-16">
        <div>
          <Logo onDark className="h-10" />
          <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed">{t.footer.blurb}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={tel} className="btn btn-light min-h-11 px-4 text-[0.875rem]">
              <Phone aria-hidden className="size-4" /> {site.contact.phone}
            </a>
            <a
              href={`https://wa.me/${site.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light min-h-11 px-4 text-[0.875rem]"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
          <p className="mt-4 text-sm">
            {site.city}, {site.region}
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow text-teal-light">{t.footer.explore}</p>
          <ul className="mt-4 grid gap-2.5">
            {t.nav.map((n) => (
              <li key={n.href}>
                <Link href={lp(n.href, lang)} className="text-sm transition-colors hover:text-snow">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.services}>
          <p className="eyebrow text-teal-light">{t.footer.services}</p>
          <ul className="mt-4 grid gap-2.5">
            {servicePages.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={lang === "en" ? `/services/${p.slug}` : lp(`/register?category=${encodeURIComponent(p.category)}#need-manpower`, lang)}
                  className="text-sm transition-colors hover:text-snow"
                >
                  {t.services.items[i].title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-teal-light">{t.footer.legal}</p>
          <ul className="mt-4 grid gap-2.5">
            {Object.entries(legalPages).map(([slug, title]) => (
              <li key={slug}>
                <Link href={`/legal/${slug}`} className="text-sm transition-colors hover:text-snow">
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="frame flex flex-col gap-2 px-5 py-6 text-xs text-snow/60 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>
            © 2026 {site.name}. {t.footer.rights}
          </p>
          <p className="eyebrow text-snow/60">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
