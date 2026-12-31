import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DESTINATIONS, bySlug, documentsFor, optionsFor, purposesFor } from "@/data/destinations";
import { formatPrice, formatProcessing } from "@/lib/format";
import { FaqList } from "@/components/FaqList";
import { PurposeTabs } from "@/components/PurposeTabs";
import { TravelDateGate } from "@/components/TravelDateGate";
import { StickyApplyBar } from "@/components/StickyApplyBar";
import { AlertSignup } from "@/components/AlertSignup";
import { imageFor } from "@/data/images";
import { spotsFor } from "@/data/spots";

type Params = { params: Promise<{ country: string }> };

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ country: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { country } = await params;
  const d = bySlug(country);
  if (!d) return {};
  // Generated from the same record the page renders — mismatch impossible.
  return {
    title: `${d.name} visa for Indians — requirements, fees & processing time`,
    description: `Apply online for a ${d.name} visa with Voyara: document checklist, all-inclusive fees from ${formatPrice(d.priceFrom)} and typical processing of ${formatProcessing(d.processingMin, d.processingMax)}.`,
    alternates: { canonical: `/visas/${d.slug}` },
  };
}

export default async function DestinationPage({ params }: Params) {
  const { country } = await params;
  const d = bySlug(country);
  if (!d) notFound();

  const purposes = purposesFor(d);
  const documentsByPurpose = Object.fromEntries(
    purposes.map((p) => [p, documentsFor(d, p)]),
  );
  const options = optionsFor(d);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.voyara.com/" },
        { "@type": "ListItem", position: 2, name: "Destinations", item: "https://www.voyara.com/visas" },
        { "@type": "ListItem", position: 3, name: `${d.name} visa`, item: `https://www.voyara.com/visas/${d.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: `${d.name} visa application assistance`,
      provider: { "@type": "Organization", name: "Voyara" },
      areaServed: { "@type": "Country", name: "India" },
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: String(d.priceFrom),
        description:
          "Starting price per traveller across all options, including government fees, processing and taxes.",
      },
    },
  ];

  return (
    <>
      {jsonLd.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}

      <section className="relative overflow-hidden bg-ink text-white">
        {imageFor(d.slug) ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageFor(d.slug)}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(100deg,rgba(33,23,18,0.94)_0%,rgba(69,51,41,0.80)_45%,rgba(242,84,45,0.40)_100%)]"
            />
          </>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(242,84,45,0.4),transparent_60%)]" aria-hidden="true" />
        )}
        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-white/70">
            <ol className="flex flex-wrap gap-1">
              <li><Link href="/" className="hover:text-white">Home</Link> /</li>
              <li><Link href="/visas" className="hover:text-white">Destinations</Link> /</li>
              <li aria-current="page" className="font-medium text-white">{d.name}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 text-center lg:col-span-7 lg:text-left">
              <div className="flex flex-col items-center gap-3 lg:flex-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://flagcdn.com/w160/${d.flag}.png`}
                  alt=""
                  aria-hidden="true"
                  className="h-9 w-14 rounded-md object-cover shadow-md ring-1 ring-white/35 sm:h-10 sm:w-14"
                />
                <h1 className="font-display text-2xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                  Apply <span className="text-electric-200">{d.name}</span> Visa Online
                </h1>
              </div>
              <p className="mx-auto max-w-xl text-sm text-white/85 sm:text-base lg:mx-0">
                Transparent partner pricing, clear document checklists, and guided application —
                facilitation by Voyara.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <span className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                  {d.visaType} eligible
                </span>
                <span className="rounded-lg border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  Typically {formatProcessing(d.processingMin, d.processingMax)}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/20 bg-white/95 p-5 text-left text-slate-800 shadow-2xl backdrop-blur-md sm:p-6">
                <div className="mb-4 flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Options starting from
                    </p>
                    <p className="mt-1 font-display text-3xl font-black tracking-tight text-ink">
                      {formatPrice(d.priceFrom)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Processing
                    </p>
                    <p className="mt-1 text-sm font-bold text-emerald-700">
                      {formatProcessing(d.processingMin, d.processingMax)}
                    </p>
                  </div>
                </div>
                <ul className="mb-5 space-y-2.5 text-xs text-slate-600 sm:text-sm">
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-600" aria-hidden="true" />
                    All-inclusive display prices (govt + facilitation + taxes)
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-600" aria-hidden="true" />
                    {d.mode === "online"
                      ? "Digital document submission — you never surrender your passport"
                      : "Guided application — appointment and document handling included"}
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-600" aria-hidden="true" />
                    {options.length} live options — pick the exact option below
                  </li>
                </ul>
                <a
                  href="#quotes"
                  className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-ink px-4 text-sm font-bold text-white shadow-lg transition hover:bg-electric-600"
                >
                  Explore options
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl flex-grow px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_360px]">
          <section id="quotes" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Select your option
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose purpose, stay and entry type that match your travel — then apply for that exact
              option.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {options.map((o) => (
                <div key={o.id} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-black text-ink">{o.name}</h3>
                    <span className="rounded-full bg-electric-50 px-2.5 py-1 text-[11px] font-bold text-electric-700">
                      {o.stay} · {o.entries}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">
                    Processing:{" "}
                    <strong className="text-ink">
                      {formatProcessing(o.processingMin, o.processingMax)}
                    </strong>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    All-inclusive, per traveller — taxes included.
                  </p>
                  <p className="mt-4 font-display text-2xl font-black text-ink">
                    {formatPrice(o.price)}
                  </p>
                  <Link
                    href={`/apply/${d.slug}?option=${o.id}`}
                    className="mt-4 flex min-h-[46px] items-center justify-center rounded-xl bg-ink px-4 text-sm font-bold text-white transition hover:bg-electric-600"
                  >
                    Apply — {o.name}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-4">
            {/* Streams at request time — the gate reads the current date. */}
            <Suspense
              fallback={
                <div className="rounded-2xl border border-line bg-white p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    When do you fly?
                  </p>
                  <div className="mt-2 h-11 rounded-xl bg-slate-100" aria-hidden="true" />
                </div>
              }
            >
              <TravelDateGate
                processingMin={d.processingMin}
                processingMax={d.processingMax}
                destinationName={d.name}
              />
            </Suspense>
            <AlertSignup slug={d.slug} destinationName={d.name} />
          </aside>
        </div>

        <section id="documents" className="scroll-mt-24 rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6 md:p-8">
          <div className="mb-5">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
              Document requirements
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Switch purpose to see the matching checklist. Every file is checked for format, size
              and dimensions the moment you upload it.
            </p>
          </div>
          <PurposeTabs purposes={purposes} documentsByPurpose={documentsByPurpose} />
        </section>

        {spotsFor(d.slug).length > 0 && (
          <section className="mt-10" aria-label={`Tourist spots in ${d.name}`}>
            <p className="text-xs font-extrabold uppercase tracking-widest text-electric-600">
              Make a trip of it
            </p>
            <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
              Cool tourist spots in {d.name}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Three unmissable places — plan the visa around them, not the other way round.
            </p>
            <ol className="mt-5 grid gap-4 md:grid-cols-3">
              {spotsFor(d.slug).map((s, i) => (
                <li
                  key={s.name}
                  className="group relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-electric-200 hover:shadow-lg"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-black text-electric-50 transition group-hover:text-electric-100"
                  >
                    {i + 1}
                  </span>
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-electric-600 text-xs font-black text-white">
                    {i + 1}
                  </span>
                  <h3 className="relative mt-3 font-display text-base font-extrabold text-ink">{s.name}</h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-slate-600">{s.blurb}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-10 rounded-2xl border border-line bg-slate-50/80 p-5 sm:p-8">
          <h2 className="font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
            Country notes
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            General notes for {d.name}. Option-specific guidelines are listed on each visa card above.
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {d.notes.map((n) => (
              <li key={n} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="mb-5 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            Frequently asked questions
          </h2>
          <FaqList items={d.faqs} />
        </section>

        <p className="mt-10 text-xs leading-relaxed text-slate-500">
          Visa requirements, fees and processing times change without notice. Final decisions rest
          with the issuing authority. Voyara is a facilitation service, not a government body.
        </p>
      </div>

      <StickyApplyBar
        slug={d.slug}
        priceLabel={`From ${formatPrice(d.priceFrom)}`}
        processingLabel={formatProcessing(d.processingMin, d.processingMax)}
      />
      <div className="h-16 sm:hidden" aria-hidden="true" />
    </>
  );
}
