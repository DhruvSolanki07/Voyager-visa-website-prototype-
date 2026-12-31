"use client";

import Link from "next/link";

/** Sticky price + Apply bar — the live site's detail pages have no persistent CTA. */
export function StickyApplyBar({
  slug,
  priceLabel,
  processingLabel,
}: {
  slug: string;
  priceLabel: string;
  processingLabel: string;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur sm:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-black text-ink">{priceLabel}</p>
          <p className="truncate text-xs font-medium text-slate-500">{processingLabel}</p>
        </div>
        <Link
          href={`/apply/${slug}`}
          className="flex h-12 shrink-0 items-center rounded-xl bg-ink px-6 text-sm font-bold text-white shadow-lg transition hover:bg-electric-600"
        >
          Apply now
        </Link>
      </div>
    </div>
  );
}
