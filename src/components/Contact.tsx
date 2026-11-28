import { Clock, Mail, MapPin, Phone } from "lucide-react";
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
    { icon: MapPin, label: t.location, value: t.locationValue },
    { icon: Clock, label: t.response, value: t.responseValue },
  ];

  return (
    <Section id="contact" label={t.label} title={t.title} tone="soft">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-8">
        <div className="grid content-start gap-4">
          <div className="rounded-2xl bg-navy p-6 text-snow lg:p-8">
            <p className="eyebrow flex items-center gap-2 text-teal-light">
              <Phone aria-hidden className="size-4" /> {t.phone}
            </p>
            <a href={tel} className="mt-3 block font-display text-2xl font-bold hover:text-teal-light lg:text-3xl">
              {phone}
            </a>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <a href={tel} className="btn btn-light min-h-11 px-3 text-[0.875rem]">
                <Phone aria-hidden className="size-4" /> {t.call}
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn min-h-11 bg-whatsapp px-3 text-[0.875rem] text-snow hover:brightness-110"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
          {email && (
            <div className="card flex gap-4 p-5">
              <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} />
              <div>
                <p className="eyebrow text-fg-3">{t.email}</p>
                <a href={`mailto:${email}`} className="mt-1 block text-base text-fg hover:text-accent">
                  {email}
                </a>
              </div>
            </div>
          )}
          {rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="card flex gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-teal-soft text-accent">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <p className="eyebrow text-fg-3">{label}</p>
                <p className="mt-1 text-base font-medium text-fg">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="card p-5 sm:p-8 lg:p-10">
          <ContactForm lang={lang} />
        </div>
      </div>
    </Section>
  );
}
