import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DESTINATIONS } from "@/data/destinations";
import { DestinationCard } from "@/components/DestinationCard";

type Lane = {
  title: string;
  description: string;
  kind: "online" | "guided";
  filter: (d: (typeof DESTINATIONS)[number]) => boolean;
};

const LANES: Record<string, Lane> = {
  "tourist-visa": {
    title: "Tourist visas",
    description:
      "Holidays, family visits and leisure travel. Start with the fully-online options — most are decided in under a week and you never surrender your passport.",
    kind: "online",
    filter: (d) => d.mode === "online",
  },
  "business-visa": {
    title: "Business visas",
    description:
      "Meetings, conferences, trade fairs and site visits. Guided applications include invitation-letter and employer-NOC checklists.",
    kind: "guided",
    filter: (d) => d.mode === "guided",
  },
  "transit-visa": {
    title: "Transit visas",
    description:
      "Short stopovers that need their own permission. Check whether your connection needs a visa before you book — the checklist on each destination tells you.",
    kind: "online",
    filter: (d) => d.mode === "online" && d.processingMax <= 10,
  },
  "group-visa": {
    title: "Group applications",
    description:
      "Family or tour-group trips: one roster, shared checklists, separate decisions per applicant. Children are priced and checklisted correctly — add them in a single application.",
    kind: "online",
    filter: (d) => d.mode === "online" && d.priceFrom <= 8000,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lane: string }>;
}): Promise<Metadata> {
  const { lane } = await params;
  const l = LANES[lane];
  if (!l) return {};
  return { title: l.title, description: l.description };
}

export function generateStaticParams() {
  return Object.keys(LANES).map((lane) => ({ lane }));
}

export default async function LanePage({ params }: { params: Promise<{ lane: string }> }) {
  const { lane } = await params;
  const l = LANES[lane];
  if (!l) notFound();
  const list = DESTINATIONS.filter(l.filter).slice(0, 12);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        {l.title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">{l.description}</p>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((d) => (
          <DestinationCard key={d.slug} d={d} />
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Showing {list.length} of {DESTINATIONS.length} destinations —{" "}
        <a href="/visas" className="font-bold text-electric-700 underline">
          see all
        </a>
        .
      </p>
    </div>
  );
}
