"use client";

import { useState } from "react";

type Doc = { key: string; title: string; bullets: string[]; sample: string };

/** Purpose tabs (TOURIST / TRANSIT / BUSINESS) driving the document checklist. */
export function PurposeTabs({
  purposes,
  documentsByPurpose,
}: {
  purposes: string[];
  documentsByPurpose: Record<string, Doc[]>;
}) {
  const [active, setActive] = useState(purposes[0]);
  const docs = documentsByPurpose[active] ?? [];

  return (
    <div>
      <div className="mb-5 flex max-w-full gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
        {purposes.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setActive(p)}
            aria-pressed={active === p}
            className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              active === p ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((d) => (
          <div key={d.key} className="flex flex-col rounded-xl border border-line bg-slate-50/80 p-4">
            <p className="mb-2 text-sm font-extrabold text-ink">{d.title}</p>
            <ul className="space-y-1 text-xs leading-relaxed text-slate-600">
              {d.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
            {d.sample && (
              <a
                href={d.sample}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-fit items-center rounded-lg border border-electric-200 bg-electric-50 px-2.5 py-1 text-[11px] font-semibold text-electric-700 hover:bg-electric-100"
              >
                Sample format
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
