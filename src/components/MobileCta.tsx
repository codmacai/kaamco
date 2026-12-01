import { dict, lp, type Lang } from "@/content/i18n";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

/** Thumb-reach bar on phones: hire, find work, and a WhatsApp chat with the public number. */
export default function MobileCta({ lang }: { lang: Lang }) {
  const t = dict[lang].mobileCta;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_auto] gap-2 border-t border-line bg-canvas/95 p-2 backdrop-blur pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <a href={lp("/register#need-manpower", lang)} className="btn btn-cta min-h-12 px-2 text-[0.875rem]">
        {t.need}
      </a>
      <a
        href={lp("/register#find-work", lang)}
        className="flex min-h-12 flex-col items-center justify-center rounded-full bg-navy px-2 text-[0.875rem] font-semibold leading-tight text-snow"
      >
        {t.work}
        {t.workSub && (
          <span lang="hi" className="text-[0.75rem] font-normal leading-none text-snow/70">
            {t.workSub}
          </span>
        )}
      </a>
      <a
        href={`https://wa.me/${site.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp}
        className="grid size-12 place-items-center rounded-full bg-ink text-whatsapp"
      >
        <WhatsAppIcon className="size-6" />
      </a>
    </div>
  );
}
