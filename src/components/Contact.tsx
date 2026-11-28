import { Phone } from "lucide-react";
import { dict, type Lang } from "@/content/i18n";
import { site } from "@/content/site";
import ContactForm from "./forms/ContactForm";
import { WhatsAppIcon } from "./icons";
import Section from "./Section";

export default function Contact({ lang }: { lang: Lang }) {
  const t = dict[lang].contact;
  const { phone, whatsapp, email } = site.contact;
  const tel = `tel:${phone.replace(/\s/g, "")}`;

  const rows = [
    ...(email ? [{ label: t.email, value: <a href={`mailto:${email}`} className="link">{email}</a> }] : []),
    { label: t.location, value: t.locationValue },
    { label: t.response, value: t.responseValue },
  ];

  const details = (
    <div className="mt-10">
      <p className="eyebrow">{t.phone}</p>
      <a href={tel} className="mt-2 block text-[1.75rem] font-semibold tracking-tight text-fg hover:text-cta">
        {phone}
      </a>
      <div className="mt-5 flex flex-wrap gap-2">
        <a href={tel} className="btn btn-outline min-h-11 px-4 text-[0.875rem]">
          <Phone aria-hidden className="size-4" /> {t.call}
        </a>
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-11 px-4 text-[0.875rem]">
          <WhatsAppIcon className="size-4 text-whatsapp" /> WhatsApp
        </a>
      </div>
      <dl className="mt-10 border-t border-line">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between gap-6 border-b border-line py-4 text-[0.9375rem]">
            <dt className="text-fg-3">{r.label}</dt>
            <dd className="text-right font-medium text-fg">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );

  return (
    <Section id="contact" label={t.label} title={t.title} layout="split" side={details}>
      <div data-reveal className="rounded-lg bg-ink-2 p-5 sm:p-8 lg:p-10">
        <ContactForm lang={lang} />
      </div>
    </Section>
  );
}
