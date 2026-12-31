import Link from "next/link";
import type { Destination } from "@/lib/types";
import { formatPrice, formatProcessing } from "@/lib/format";
import { imageFor } from "@/data/images";

export function DestinationCard({ d, eager = false }: { d: Destination; eager?: boolean }) {
  const image = imageFor(d.slug);
  return (
    <Link
      href={`/visas/${d.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border-2 border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[8px_8px_0_0_var(--color-electric-600)]"
      data-destination={d.slug}
      data-search={`${d.name} ${d.visaType} ${d.region} ${d.mode === "online" ? "online evisa" : "guided"}`.toLowerCase()}
    >
      <div className="relative flex h-44 items-end overflow-hidden bg-gradient-to-br from-ink to-ink-soft p-3">
        {image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`${d.name} destination photo`}
              loading={eager ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
            />
          </>
        ) : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://flagcdn.com/w160/${d.flag}.png`}
          alt=""
          aria-hidden="true"
          loading={eager ? "eager" : "lazy"}
          className="absolute right-3 top-3 h-9 w-14 rotate-2 rounded-sm object-cover shadow-lg ring-2 ring-white/70"
        />
        <span className="relative -rotate-3 bg-electric-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white shadow-md">
          {d.visaType}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-display text-xl font-black tracking-tight text-ink">{d.name}</h3>
        <p className="text-xs font-semibold text-emerald-700">
          {d.mode === "online" ? "Fully online application" : "Guided visa application"}
        </p>
        <p className="text-xs text-stone-500">{formatProcessing(d.processingMin, d.processingMax)}</p>
        <p className="mt-auto flex items-baseline justify-between pt-3">
          <span className="text-sm text-stone-500">
            from{" "}
            <span className="font-display text-xl font-black text-electric-700">
              {formatPrice(d.priceFrom)}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="font-display text-xl font-black text-electric-600 transition-transform duration-300 group-hover:translate-x-1.5"
          >
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
