"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type Slide = { title: string; text: string; href: string; image: StaticImageData; alt: string; n: string };

/** Swipeable row of service cards with previous/next buttons. */
export default function ServicesSlider({ slides, linkLabel, prev, next }: { slides: Slide[]; linkLabel: string; prev: string; next: string }) {
  const row = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? el.clientWidth) + 24), behavior: "smooth" });
  };
  return (
    <div>
      <ul
        ref={row}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mr-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:ml-0 lg:gap-6 lg:scroll-pl-0 lg:pl-0 lg:pr-12 [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s) => (
          <li key={s.href} data-fade className="w-[80%] shrink-0 snap-start last:snap-end sm:w-[58%] lg:w-[40%]">
            <Link href={s.href} className="group block">
              <span className="block text-sm tabular-nums text-fg-3">{s.n}</span>
              <h3 className="mt-1 truncate text-xl tracking-tight text-fg sm:text-2xl lg:text-[1.75rem]">{s.title}</h3>
              <div data-img className="relative mt-3 aspect-[4/3] overflow-hidden rounded-2xl bg-ink-3">
                <Image src={s.image} alt={s.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 85vw" className="object-cover" />
              </div>
              <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-fg-2">{s.text}</p>
              <span className="link mt-3 inline-block text-[0.9375rem] font-medium text-fg">{linkLabel}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-end gap-2 sm:mt-8 sm:justify-start">
        <button type="button" onClick={() => move(-1)} aria-label={prev} className="grid size-12 place-items-center rounded-full bg-ink text-fg transition-colors hover:bg-navy hover:text-snow">
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={next} className="grid size-12 place-items-center rounded-full bg-ink text-fg transition-colors hover:bg-navy hover:text-snow">
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  );
}
