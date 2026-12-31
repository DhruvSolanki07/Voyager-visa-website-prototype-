"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { DestinationCombobox } from "./DestinationCombobox";

/**
 * Instant client-side filter for the 83-card listing — no page reload,
 * keyboard navigable, counts results live.
 */
export function SearchFilter({ total }: { total: number }) {
  const [q, setQ] = useState("");
  const [visible, setVisible] = useState(total);
  const inputRef = useRef<HTMLInputElement>(null);

  const cards = useMemo(
    () =>
      typeof document === "undefined"
        ? []
        : Array.from(document.querySelectorAll<HTMLElement>("[data-search]")),
    [],
  );

  // apply ?q= from the home-page search box on mount (client-side keeps /visas static)
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (initial) {
      setQ(initial);
      applyFilter(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function applyFilter(value: string) {
    const needle = value.trim().toLowerCase();
    let n = 0;
    for (const el of cards) {
      const hit = !needle || (el.dataset.search ?? "").includes(needle);
      el.style.display = hit ? "" : "none";
      if (hit) n++;
    }
    setVisible(n);
    if (needle.length > 2) track("search", { q: needle, results: String(n) });
    // hide region sections that end up empty
    for (const section of document.querySelectorAll<HTMLElement>("[data-region-section]")) {
      const any = Array.from(section.querySelectorAll<HTMLElement>("[data-search]")).some(
        (el) => el.style.display !== "none",
      );
      section.style.display = any ? "" : "none";
    }
  }

  return (
    <div className="mb-6">
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
        </svg>
        <DestinationCombobox
          inputRef={inputRef}
          value={q}
          onChange={(v) => {
            setQ(v);
            applyFilter(v);
          }}
          placeholder="Search destination country — try “thai”, “schengen”, “e-visa”…"
          ariaLabel="Search destinations"
          className="h-14 w-full rounded-2xl border border-line bg-white pl-12 pr-16 text-base font-medium text-ink outline-none transition focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
        />
        {q && (
          <button
            type="button"
            onClick={() => {
              setQ("");
              applyFilter("");
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100"
          >
            Clear
          </button>
        )}
      </div>
      <p aria-live="polite" className="mt-2 text-sm font-medium text-slate-500">
        {q ? `${visible} of ${total} destinations match “${q}”` : `${total} destinations`}
      </p>
    </div>
  );
}
