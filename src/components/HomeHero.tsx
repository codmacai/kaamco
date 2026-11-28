"use client";

import { useRouter } from "next/navigation";
import { lp, type Lang } from "@/content/i18n";
import Chooser from "./register/Chooser";
import { PATHS, type PathKey } from "./register/paths";

/** Homepage hero: the three paths. Each card opens its form on /register. */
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
    </div>
  );
}
