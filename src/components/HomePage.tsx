import { dict, type Lang } from "@/content/i18n";
import { site } from "@/content/site";
import Contact from "./Contact";
import CtaBand from "./CtaBand";
import Faq from "./Faq";
import Footer from "./Footer";
import Header from "./Header";
import HomeHero from "./HomeHero";
import MobileCta from "./MobileCta";
import Motion from "./Motion";
import Process from "./Process";
import Services from "./Services";
import Stats from "./Stats";
import WorkersPartners from "./WorkersPartners";
import Why from "./Why";

export default function HomePage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  // Structured data for rich results (organization, services, FAQ).
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        slogan: site.tagline,
        url: site.url,
        logo: `${site.url}/icon.png`,
        description: site.description,
        areaServed: { "@type": "City", name: site.city },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.contact.phone.replace(/\s/g, ""),
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "Service",
        serviceType: "Manpower supply",
        provider: { "@id": `${site.url}/#org` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Manpower services",
          itemListElement: t.services.items.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.text },
          })),
        },
      },
      {
        "@type": "FAQPage",
        inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header lang={lang} />
      <main id="main" data-lenis className="overflow-x-clip">
        <HomeHero lang={lang} />
        <Why lang={lang} />
        <Process lang={lang} />
        <Services lang={lang} />
        <Stats lang={lang} />
        <WorkersPartners lang={lang} />
        <Faq lang={lang} />
        <Contact lang={lang} />
        <CtaBand lang={lang} />
      </main>
      <Footer lang={lang} />
      <MobileCta lang={lang} />
      <Motion />
    </>
  );
}
