"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { dict, lp, type Lang } from "@/content/i18n";

export default function MobileNav({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const ctas = [
    { href: "/register#need-manpower", label: t.paths.company.cta },
    { href: "/register#find-work", label: t.paths.worker.cta },
    { href: "/register#supply-manpower", label: t.paths.supplier.cta },
  ];

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.header.closeMenu : t.header.openMenu}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-lg border border-line-strong text-fg"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto border-t border-line bg-ink">
          <nav aria-label="Mobile" className="flex flex-col px-4 py-3">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={lp(item.href, lang)}
                onClick={() => setOpen(false)}
                className="flex min-h-13 items-center justify-between rounded-lg px-3 py-3.5 font-display text-lg font-semibold text-fg hover:bg-ink-2"
              >
                {item.label}
                <ArrowRight aria-hidden className="size-4 text-fg-3" />
              </a>
            ))}
          </nav>
          <div className="mt-auto grid gap-2 border-t border-line bg-ink-2 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {ctas.map((c) => (
              <a key={c.href} href={lp(c.href, lang)} onClick={() => setOpen(false)} className="btn btn-cta justify-between">
                {c.label} <ArrowRight aria-hidden className="size-5" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
