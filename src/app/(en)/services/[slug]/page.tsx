import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Lightbulb, MapPin, Minus, Phone, Plus } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileCta from "@/components/MobileCta";
import { servicePhotos } from "@/components/Services";
import { servicePages, site } from "@/content/site";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => servicePages.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const page = find((await params).slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: { url: `/services/${page.slug}`, title: `${page.metaTitle} | ${site.name}`, description: page.metaDescription },
  };
}

const STEPS = [
  "Share category, location, headcount, deployment date and a confidential budget.",
  "Our team reviews it during business hours and calls you.",
  "We confirm scope, shifts, availability and terms in writing.",
  "Deployment is coordinated and followed up with you.",
];

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const page = find((await params).slug);
  if (!page) notFound();
  const i = servicePages.indexOf(page);
  const requestHref = `/register?category=${encodeURIComponent(page.category)}#need-manpower`;
  const others = servicePages.filter((p) => p.slug !== page.slug);
  const tel = `tel:${site.contact.phone.replace(/\s/g, "")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: page.title,
    description: page.summary,
    areaServed: { "@type": "City", name: site.city },
    provider: { "@type": "Organization", name: site.name, url: site.url, telephone: site.contact.phone.replace(/\s/g, "") },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header lang="en" />
      <main id="main">
        {/* ── hero ─────────────────────────────────── */}
        <section className="relative overflow-hidden bg-ink-2">
          <div aria-hidden className="dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_75%)]" />
          <div className="frame relative grid gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-12 lg:py-20">
            <div>
              <nav aria-label="Breadcrumb" className="text-[0.875rem] text-fg-3">
                <Link href="/" className="hover:text-fg">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <Link href="/#services" className="hover:text-fg">
                  Services
                </Link>
                <span className="mx-2">/</span>
                <span className="text-fg-2">{page.title}</span>
              </nav>
              <h1 className="display mt-5 text-[clamp(2.125rem,4.2vw,3.5rem)] text-fg">{page.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-2">{page.summary}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={requestHref} className="btn btn-cta">
                  Request {page.title} staff <ArrowRight aria-hidden className="size-4" />
                </Link>
                <a href={tel} className="btn btn-outline">
                  <Phone aria-hidden className="size-4" /> Call {site.contact.phone}
                </a>
              </div>
              <p className="mt-5 text-[0.875rem] text-fg-3">No public rates — share a confidential budget in the form.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-3 shadow-lift">
              <Image
                src={servicePhotos[i]}
                alt={`${page.title} — illustrative photo`}
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── scope / use case / coverage ──────────── */}
        <section aria-labelledby="scope-title" className="bg-ink">
          <div className="frame grid gap-5 px-5 py-14 sm:px-8 lg:grid-cols-3 lg:gap-6 lg:px-12 lg:py-20">
            <div className="card p-6 lg:p-8">
              <h2 id="scope-title" className="eyebrow text-accent">
                Service scope
              </h2>
              <ul className="mt-5 grid gap-3">
                {page.scope.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-fg">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal text-snow">
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex gap-3 border-t border-line pt-5 text-[0.9375rem] text-fg-2">
                <Minus aria-hidden className="mt-1 size-4 shrink-0 text-fg-3" />
                {page.notIncluded}
              </p>
            </div>
            <div className="card p-6 lg:p-8">
              <h2 className="eyebrow flex items-center gap-2 text-accent">
                <Lightbulb aria-hidden className="size-4" /> Example use case
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-fg">{page.useCase}</p>
            </div>
            <div className="rounded-2xl bg-navy p-6 text-snow lg:p-8">
              <h2 className="eyebrow text-teal-light">Location coverage</h2>
              <p className="mt-5 flex items-center gap-2 font-display text-2xl font-bold">
                <MapPin aria-hidden className="size-5 text-teal-light" /> {site.city}
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-snow/75">
                We currently operate in Bengaluru. For other locations, tell us in the form and we&rsquo;ll confirm honestly
                whether we can support it.
              </p>
            </div>
          </div>
        </section>

        {/* ── process ─────────────────────────────── */}
        <section aria-labelledby="how-title" className="bg-ink-2">
          <div className="frame px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
            <h2 id="how-title" className="display text-[clamp(1.75rem,3vw,2.5rem)] text-fg">
              How a request works
            </h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, n) => (
                <li key={step} className="card p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-teal font-display font-bold text-snow">{n + 1}</span>
                  <p className="mt-4 text-base leading-relaxed text-fg">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────── */}
        <section aria-labelledby="faq-title" className="bg-ink">
          <div className="frame px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
            <h2 id="faq-title" className="display text-[clamp(1.75rem,3vw,2.5rem)] text-fg">
              Questions
            </h2>
            <div className="mt-8 grid gap-3">
              {page.faqs.map((f) => (
                <details key={f.q} className="card group overflow-hidden open:border-teal/40">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 hover:bg-ink-2 sm:px-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="flex-1 font-display text-lg font-bold text-fg">{f.q}</h3>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-2 text-fg-2 transition-colors group-open:bg-teal group-open:text-snow">
                      <Plus aria-hidden className="size-4 transition-transform group-open:rotate-45" />
                    </span>
                  </summary>
                  <p className="max-w-3xl px-5 pb-5 text-base leading-relaxed text-fg-2 sm:px-6">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── closing CTA ─────────────────────────── */}
        <section aria-labelledby="cta-title" className="bg-ink px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <div className="frame overflow-hidden rounded-3xl bg-navy text-snow">
            <div className="flex flex-col gap-6 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-14">
              <div>
                <h2 id="cta-title" className="display text-[clamp(1.75rem,3vw,2.5rem)]">
                  Your requirement. Our coordination.
                </h2>
                <p className="mt-3 max-w-xl text-base text-snow/75">Takes about two minutes. You get a reference ID straight away.</p>
              </div>
              <Link href={requestHref} className="btn btn-cta shrink-0">
                Send Workforce Requirement <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <div className="border-t border-white/10 px-7 py-6 sm:px-10 lg:px-14">
              <p className="eyebrow text-teal-light">Other services</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`} className="btn btn-light min-h-11 px-4 text-[0.875rem] font-semibold">
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="en" />
      <MobileCta lang="en" />
    </>
  );
}
