import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone, Plus } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileCta from "@/components/MobileCta";
import { servicePhotos } from "@/components/Services";
import { servicePages, site } from "@/content/site";
import "@/styles/register.css";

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
        <section className="bg-ink">
          <div className="frame grid gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-12 lg:pb-24 lg:pt-16">
            <div className="lg:col-span-6">
              <nav aria-label="Breadcrumb" className="text-sm text-fg-3">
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
              <h1 className="rv display mt-6 text-[clamp(2.25rem,4vw,3.25rem)] text-fg">{page.h1}</h1>
              <p className="rv mt-5 max-w-xl text-lg leading-relaxed text-fg-2" style={{ "--d": "0.06s" } as CSSProperties}>
                {page.summary}
              </p>
              <div className="rv mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ "--d": "0.12s" } as CSSProperties}>
                <Link href={requestHref} className="btn btn-cta">
                  Request {page.title} staff <ArrowRight aria-hidden className="size-4" />
                </Link>
                <a href={tel} className="btn btn-outline">
                  <Phone aria-hidden className="size-4" /> Call {site.contact.phone}
                </a>
              </div>
              <p className="mt-5 text-sm text-fg-3">No public rates — share a confidential budget in the form.</p>
            </div>
            <div
              className="rv relative aspect-[4/3] overflow-hidden rounded-lg bg-ink-3 lg:col-span-6"
              style={{ "--d": "0.1s" } as CSSProperties}
            >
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
          <div className="frame px-5 sm:px-8 lg:px-12">
            <div data-stagger className="grid gap-12 border-t border-line py-16 lg:grid-cols-3 lg:gap-8 lg:py-24">
              <div>
                <h2 id="scope-title" className="eyebrow">
                  Service scope
                </h2>
                <ul className="mt-5 border-t border-line">
                  {page.scope.map((item) => (
                    <li key={item} className="border-b border-line py-3 text-base text-fg">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[0.9375rem] leading-relaxed text-fg-3">{page.notIncluded}</p>
              </div>
              <div>
                <h2 className="eyebrow">Example use case</h2>
                <p className="mt-5 text-xl leading-relaxed text-fg">{page.useCase}</p>
              </div>
              <div className="rounded-lg bg-ink-2 p-6 lg:p-8">
                <h2 className="eyebrow">Location coverage</h2>
                <p className="mt-4 flex items-center gap-2.5 text-2xl font-semibold text-fg">
                  <span aria-hidden className="size-2 rounded-full bg-teal" /> {site.city}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">
                  We currently operate in Bengaluru. For other locations, tell us in the form and we&rsquo;ll confirm honestly
                  whether we can support it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── process ─────────────────────────────── */}
        <section aria-labelledby="how-title" className="bg-ink">
          <div className="frame px-5 sm:px-8 lg:px-12">
            <div className="border-t border-line py-16 lg:py-24">
              <h2 id="how-title" data-reveal className="display text-[clamp(1.75rem,3vw,2.5rem)] text-fg">
                How a request works
              </h2>
              <ol data-stagger className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step, n) => (
                  <li key={step} className="border-t border-fg pt-5">
                    <span className="text-sm font-medium tabular-nums text-fg-3">{String(n + 1).padStart(2, "0")}</span>
                    <p className="mt-8 text-base leading-relaxed text-fg">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────── */}
        <section aria-labelledby="faq-title" className="bg-ink">
          <div className="frame px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 border-t border-line py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
              <h2 id="faq-title" data-reveal className="display text-[clamp(1.75rem,3vw,2.5rem)] text-fg lg:col-span-4">
                Questions
              </h2>
              <div data-stagger className="border-t border-line lg:col-span-7 lg:col-start-6">
                {page.faqs.map((f) => (
                  <details key={f.q} className="group border-b border-line">
                    <summary className="flex min-h-16 cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                      <h3 className="text-lg font-medium leading-snug text-fg">{f.q}</h3>
                      <Plus aria-hidden className="mt-1 size-5 shrink-0 text-fg-3 transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="max-w-2xl pb-6 pr-10 text-base leading-relaxed text-fg-2">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── closing CTA ─────────────────────────── */}
        <section aria-labelledby="cta-title" className="bg-ink px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <div data-reveal className="frame rounded-lg bg-navy text-snow">
            <div className="flex flex-col gap-6 p-7 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-14">
              <div>
                <h2 id="cta-title" className="display text-[clamp(1.75rem,3vw,2.5rem)]">
                  Your requirement. Our coordination.
                </h2>
                <p className="mt-3 max-w-xl text-base text-snow/70">Takes about two minutes. You get a reference ID straight away.</p>
              </div>
              <Link href={requestHref} className="btn btn-cta shrink-0">
                Send Workforce Requirement <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <div className="flex flex-col gap-3 border-t border-white/10 px-7 py-6 sm:flex-row sm:items-baseline sm:gap-6 sm:px-10 lg:px-14">
              <p className="text-sm text-snow/55">Other services</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`} className="text-[0.9375rem] text-snow/85 underline decoration-white/30 underline-offset-4 hover:decoration-white">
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
