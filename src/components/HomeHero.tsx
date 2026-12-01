"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import aisle from "@/assets/images/warehouse-aisle.jpg";
import worker from "@/assets/images/worker-concrete.jpg";
import team from "@/assets/images/site-team.jpg";
import cleaning from "@/assets/images/services/cleaning.jpg";
import shifting from "@/assets/images/services/shifting.jpg";
import warehouse from "@/assets/images/services/warehouse.jpg";
import facility from "@/assets/images/services/facility.jpg";
import { lp, type Lang } from "@/content/i18n";
import Chooser from "./register/Chooser";
import { PATHS, type PathKey } from "./register/paths";

const GALLERY = [cleaning, worker, warehouse, team, shifting, aisle, facility];

/** Homepage hero: the three paths, then an endless strip of work photos. */
export default function HomeHero({ lang }: { lang: Lang }) {
  const router = useRouter();
  const go = (k: PathKey) => {
    // CTAs land straight on the form (spec §02); hide the chooser until it shows.
    document.documentElement.classList.add("kc-deep");
    router.push(lp(`/register${PATHS.find((p) => p.key === k)!.hash}`, lang));
  };
  return (
    <div className="kc-stage relative overflow-x-clip">
      <Chooser as="section" lang={lang} onChoose={go} />
      <div aria-hidden className="rv mt-10 overflow-hidden lg:mt-16" style={{ "--d": "0.7s" } as CSSProperties}>
        <div className="kc-marquee" style={{ "--dur": "70s" } as CSSProperties}>
          {[...GALLERY, ...GALLERY].map((img, i) => (
            <div
              key={i}
              className={`relative mr-3 h-52 shrink-0 overflow-hidden rounded-2xl lg:mr-4 bg-ink-3 sm:h-64 lg:h-[23rem] ${
                i % 2 ? "w-40 sm:w-52 lg:w-[21rem]" : "w-64 sm:w-80 lg:w-[28rem]"
              }`}
            >
              <Image src={img} alt="" fill sizes="(min-width: 1024px) 450px, 320px" placeholder="blur" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
