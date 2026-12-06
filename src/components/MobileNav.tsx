"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { dict, lp, type Lang } from "@/content/i18n";
import LangSwitch from "./LangSwitch";

export default function MobileNav({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // Close if the screen grows to desktop width while open.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    const html = document.documentElement;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      html.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  const ctas = [
    { href: "/register#need-manpower", label: t.paths.company.cta },
    { href: "/register#find-work", label: t.paths.worker.cta },
    { href: "/register#supply-manpower", label: t.paths.supplier.cta },
  ];

  // Rendered into <body>: the frosted header creates a containing block that would
  // otherwise trap a fixed, full-screen panel inside the pill.
  const panel = (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.header.openMenu}
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-canvas lg:hidden"
      data-lenis-prevent
    >
      <div className="flex items-center justify-between px-5 pt-5">
        <LangSwitch lang={lang} />
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t.header.closeMenu}
          className="grid size-11 place-items-center rounded-full bg-ink text-fg"
        >
          <X className="size-5" />
        </button>
      </div>
      <nav aria-label="Mobile" className="flex flex-col px-5 pt-4">
        {t.nav.map((item) => (
          <a
            key={item.href}
            href={lp(item.href, lang)}
            onClick={() => setOpen(false)}
            className="flex min-h-14 items-center justify-between border-b border-line py-3.5 text-[1.375rem] tracking-tight text-fg"
          >
            {item.label}
            <ArrowRight aria-hidden className="size-4 text-fg-3" />
          </a>
        ))}
      </nav>
      <div className="mt-auto grid gap-2 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        {ctas.map((c) => (
          <a key={c.href} href={lp(c.href, lang)} onClick={() => setOpen(false)} className="btn btn-cta justify-between">
            {c.label} <ArrowRight aria-hidden className="size-5" />
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.header.closeMenu : t.header.openMenu}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-full bg-ink-2 text-fg"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && createPortal(panel, document.body)}
    </div>
  );
}
