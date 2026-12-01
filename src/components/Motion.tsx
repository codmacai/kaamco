"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Page motion: marks [data-split] / [data-fade] / [data-img] elements
 * with `.in` when they scroll into view, and enables smooth wheel
 * scrolling (Lenis) on desktop pages that opt in with [data-lenis].
 */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    (window as unknown as { __kcMotion?: boolean }).__kcMotion = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-split],[data-fade],[data-img]").forEach((el) => {
      if (el.classList.contains("in")) return;
      io.observe(el);
    });

    let lenis: Lenis | null = null;
    if (!reduce && document.querySelector("[data-lenis]") && window.matchMedia("(pointer: fine) and (min-width: 1280px)").matches) {
      lenis = new Lenis({ autoRaf: true, anchors: { offset: -96 } });
    }

    return () => {
      io.disconnect();
      lenis?.destroy();
    };
  }, [path]);

  return null;
}
