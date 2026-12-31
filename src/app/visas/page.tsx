import type { Metadata } from "next";
import { DESTINATIONS } from "@/data/destinations";
import { DestinationCard } from "@/components/DestinationCard";
import { SearchFilter } from "@/components/SearchFilter";

export const metadata: Metadata = {
  title: "Visa Destinations, Fees & Processing for Indians",
  description:
    "Live requirements and all-inclusive pricing for every supported destination — 83 countries, 48 fully online. Compare processing times and apply.",
};

const SECTIONS = [
  { region: "international", title: "International" },
  { region: "schengen", title: "Schengen / Europe" },
] as const;

// ?q= from the home search box is picked up client-side so this listing
// stays fully static (see SearchFilter).
export default function VisasPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Where are you headed?
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Live requirements and all-inclusive pricing for every supported destination.
      </p>

      <div className="mt-6">
        <SearchFilter total={DESTINATIONS.length} />
      </div>

      {SECTIONS.map((s) => {
        const list = DESTINATIONS.filter((d) => d.region === s.region);
        return (
          <section key={s.region} data-region-section className="mb-10">
            <div className="mb-4 flex items-baseline gap-3">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                {s.title}
              </h2>
              <span className="text-sm font-medium text-slate-400">{list.length} destinations</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((d) => (
                <DestinationCard key={d.slug} d={d} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
