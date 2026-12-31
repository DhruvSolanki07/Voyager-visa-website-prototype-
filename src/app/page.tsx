import Link from "next/link";
import Image from "next/image";
import { DESTINATIONS, bySlug } from "@/data/destinations";
import { formatPrice } from "@/lib/format";
import { DestinationCard } from "@/components/DestinationCard";
import { TrustBar } from "@/components/TrustBar";
import { FaqList } from "@/components/FaqList";
import { HeroSearch } from "@/components/HeroSearch";
import { imageFor } from "@/data/images";

const STEPS = [
  ["Choose your visa", "Pick your destination, purpose and processing speed. One all-inclusive price — government fees, processing and taxes included."],
  ["Add travellers & documents", "Guided forms validate passport numbers, dates and contact details as you type. Files are checked instantly for format, size and photo dimensions."],
  ["We process & you track", "Our documentation team reviews every file before submission. Follow live status in your account with proactive email, SMS and WhatsApp updates."],
  ["Receive your e-visa", "Download your approved visa securely from your Voyara account, ready for travel."],
] as const;

const HOME_FAQS = [
  {
    q: "Does Voyara guarantee my visa will be approved?",
    a: "No. We are a private facilitation service, not an embassy or government body. Grant or refusal rests solely with the issuing authority — what we guarantee is a complete, correctly checked file and honest status at every stage.",
  },
  {
    q: "What happens if my application is refused?",
    a: "We tell you plainly, explain the ground where the authority states it, and advise on next steps. Government fees are non-refundable on refusal; where a specific refund promise was shown before payment, it applies. See our Refunds & Cancellation policy.",
  },
  {
    q: "How do I pay?",
    a: "UPI, card or net banking — and only after everything on the review screen is complete. The price you see is the price you pay: government fee, our processing and taxes included.",
  },
  {
    q: "Can I apply for my family or a group?",
    a: "Yes. Add each traveller in one application; children are priced and checklisted correctly. Each applicant is still a separate application and a decision on one does not decide another.",
  },
];

export default function HomePage() {
  const popular = [
    "sri-lanka", "malaysia", "hong-kong", "south-africa", "brazil", "taiwan", "indonesia", "kuwait",
  ].map((s) => DESTINATIONS.find((d) => d.slug === s)!);

  const heroChips = ["dubai", "thailand", "sri-lanka", "malaysia", "france", "singapore"].flatMap((s) => {
    const d = bySlug(s);
    return d ? [d] : [];
  });

  return (
    <>
      {/* Sunset-editorial hero — cream paper, serif display type, tilted polaroids */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-electric-200/50 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-amber-200/60 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-sand blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-12 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="inline-flex -rotate-2 items-center gap-2 bg-ink px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-cream shadow-[4px_4px_0_0_var(--color-electric-600)]">
              {DESTINATIONS.length} destinations · {DESTINATIONS.filter((d) => d.mode === "online").length} fully online
            </p>
            <h1 className="mt-6 font-display text-5xl font-black leading-[0.98] tracking-tight text-ink sm:text-7xl">
              Your visa,
              <br />
              <span className="relative inline-block text-electric-600">
                the lovely way.
                <svg viewBox="0 0 220 12" aria-hidden="true" className="absolute -bottom-2 left-0 w-full text-amber-400" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
                  <path d="M3 9C60 3 160 3 217 8" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
              Tourist, business and transit visas for Indian travellers — clear checklists,
              one all-inclusive price, and live tracking from apply to airport.
            </p>

            <HeroSearch />

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {heroChips.map((d) => (
                <Link
                  key={d.slug}
                  href={`/visas/${d.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white py-1.5 pl-2 pr-3 text-xs font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-electric-600 hover:shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://flagcdn.com/w40/${d.flag}.png`}
                    alt=""
                    aria-hidden="true"
                    className="h-4 w-5 rounded-sm object-cover"
                  />
                  {d.name}
                  <span className="font-bold text-electric-700">from {formatPrice(d.priceFrom)}</span>
                </Link>
              ))}
            </div>

            <p className="mt-5 max-w-md text-xs leading-relaxed text-stone-500">
              Voyara is a visa facilitation service, not a government body. Approval rests solely
              with the issuing authorities.
            </p>
          </div>

          {/* Polaroid collage */}
          <div className="relative lg:col-span-5">
            <div className="relative ml-auto w-full max-w-md rotate-2 bg-white p-3 pb-4 shadow-[10px_14px_0_0_rgba(33,23,18,0.12)] ring-1 ring-ink/10">
              <div aria-hidden="true" className="absolute -top-3 left-10 z-10 h-6 w-24 -rotate-6 bg-amber-200/80" />
              <div className="relative aspect-[4/3]">
                <Image src="/hero-voyara.jpg" alt="Alpine sunrise above a sea of clouds" fill preload sizes="(min-width: 1024px) 480px, 90vw" className="object-cover" />
              </div>
              <p className="mt-3 text-center font-display text-lg font-semibold text-ink">
                Somewhere above the clouds…
              </p>
              <p className="text-center text-xs font-medium uppercase tracking-widest text-stone-400">
                your next stamp awaits
              </p>
            </div>

            <div className="absolute -bottom-10 left-0 hidden w-40 -rotate-6 bg-white p-2 pb-3 shadow-xl ring-1 ring-ink/10 sm:block lg:-left-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageFor("dubai")} alt="Dubai skyline" className="aspect-square w-full object-cover" />
              <p className="mt-1.5 text-center font-display text-sm font-bold text-ink">Dubai · 4–5 days</p>
            </div>

            <div className="absolute -left-3 top-6 flex h-28 w-28 -rotate-8 flex-col items-center justify-center rounded-full bg-electric-600 text-center text-white shadow-[5px_5px_0_0_var(--color-ink)] lg:-left-8">
              <span className="font-display text-3xl font-black leading-none">{DESTINATIONS.length}</span>
              <span className="mt-1 px-3 text-[10px] font-bold uppercase leading-tight tracking-wider">
                destinations & counting
              </span>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Popular destinations
            </h2>
            <p className="mt-1 text-sm text-slate-500">Cheapest and fastest options right now.</p>
          </div>
          <Link href="/visas" className="shrink-0 text-sm font-bold text-electric-700 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((d, i) => (
            <DestinationCard key={d.slug} d={d} eager={i < 4} />
          ))}
        </div>
      </section>

      <section className="border-y-2 border-ink/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            How it works
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([title, body], i) => (
              <li key={title} className="rounded-2xl border border-line bg-white p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-electric-600 font-display text-lg font-black text-white shadow-[3px_3px_0_0_var(--color-ink)]">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 text-center">
            <Link
              href="/how-it-works"
              className="inline-flex h-12 items-center rounded-xl border border-ink px-6 text-sm font-bold text-ink transition hover:bg-ink hover:text-white"
            >
              See the full 7 steps
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Whatever the trip, there&apos;s a lane for it
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["/tourist-visa", "Tourist visas", "Holidays, family visits and leisure travel."],
            ["/business-visa", "Business visas", "Meetings, conferences, trade fairs and site visits."],
            ["/transit-visa", "Transit visas", "Short stopovers that need their own permission."],
          ].map(([href, title, body]) => (
            <Link
              key={href}
              href={href}
              className="group rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-electric-600 hover:shadow-lg"
            >
              <h3 className="font-display text-lg font-extrabold text-ink group-hover:text-electric-700">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{body}</p>
              <span className="mt-4 inline-block text-sm font-bold text-electric-700">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <h2 className="mb-5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Frequently asked questions
        </h2>
        <FaqList items={HOME_FAQS} />
      </section>
    </>
  );
}
