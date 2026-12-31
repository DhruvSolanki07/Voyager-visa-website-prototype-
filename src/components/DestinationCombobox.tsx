"use client";

import { useEffect, useId, useMemo, useRef, useState, type RefObject } from "react";
import { useRouter } from "next/navigation";
import { DESTINATIONS } from "@/data/destinations";
import { formatPrice, formatProcessing } from "@/lib/format";
import { track } from "@/lib/analytics";

type Option = (typeof DESTINATIONS)[number];

const MAX_SUGGESTIONS = 8;

/** Rank: name-prefix matches first, then name-contains, then visa-type/region. */
function suggestionsFor(q: string): Option[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  const rank = (d: Option) => {
    const name = d.name.toLowerCase();
    if (name.startsWith(needle)) return 0;
    if (name.includes(needle)) return 1;
    if (d.visaType.toLowerCase().includes(needle)) return 2;
    if (d.region.toLowerCase().includes(needle)) return 3;
    if (d.mode === "online" && "online evisa online e-visa".includes(needle)) return 4;
    return Infinity;
  };
  return DESTINATIONS.filter((d) => rank(d) < Infinity)
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))
    .slice(0, MAX_SUGGESTIONS);
}

/**
 * Search input with a destination dropdown — flags, visa type, processing
 * time and starting price per suggestion. Arrow keys + Enter navigate,
 * mouse click picks, and picking goes straight to the destination page.
 */
export function DestinationCombobox({
  name,
  value,
  onChange,
  placeholder,
  ariaLabel = "Search destinations",
  className = "",
  onPick,
  inputRef,
}: {
  name?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  /** Defaults to navigating to /visas/<slug>. */
  onPick?: (slug: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const listId = useId();
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  const suggestions = useMemo(() => suggestionsFor(value), [value]);
  const showDropdown = open && value.trim().length > 0;

  useEffect(() => {
    setHighlight(suggestions.length ? 0 : -1);
  }, [suggestions]);

  useEffect(() => {
    if (highlight >= 0) itemRefs.current[highlight]?.scrollIntoView({ block: "nearest" });
  }, [highlight]);

  function pick(slug: string) {
    track("search_pick", { slug });
    setOpen(false);
    if (onPick) onPick(slug);
    else router.push(`/visas/${slug}`);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" && suggestions.length) {
      e.preventDefault();
      setOpen(true);
      setHighlight((h) => (h + 1) % suggestions.length);
    } else if (e.key === "ArrowUp" && suggestions.length) {
      e.preventDefault();
      setHighlight((h) => (h - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" && highlight >= 0 && suggestions[highlight]) {
      // Let a surrounding <form> handle Enter when nothing is highlighted;
      // with a highlight, picking wins over submitting the raw query.
      e.preventDefault();
      pick(suggestions[highlight].slug);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        name={name}
        type="search"
        role="combobox"
        aria-expanded={showDropdown}
        aria-controls={listId}
        aria-activedescendant={highlight >= 0 ? `${listId}-opt-${highlight}` : undefined}
        aria-label={ariaLabel}
        aria-autocomplete="list"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className={className}
      />

      {showDropdown && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Destination suggestions"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[22rem] overflow-y-auto rounded-xl border-2 border-ink/10 bg-white py-1.5 text-left shadow-[6px_6px_0_0_rgba(33,23,18,0.18)]"
        >
          {suggestions.length === 0 ? (
            <li className="px-4 py-3 text-sm text-stone-500">
              No destinations match “{value.trim()}” — try a country name, or press Enter to search all.
            </li>
          ) : (
            suggestions.map((d, i) => (
              <li
                key={d.slug}
                id={`${listId}-opt-${i}`}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                role="option"
                aria-selected={i === highlight}
                className={`flex cursor-pointer items-center gap-3 px-3 py-2.5 ${
                  i === highlight ? "bg-electric-50" : "hover:bg-electric-50"
                }`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(d.slug);
                }}
                onMouseEnter={() => setHighlight(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://flagcdn.com/w80/${d.flag}.png`}
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-9 shrink-0 rounded-sm object-cover ring-1 ring-ink/10"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-ink">{d.name}</span>
                  <span className="block truncate text-xs text-stone-500">
                    {d.visaType} · {formatProcessing(d.processingMin, d.processingMax)}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">from</span>
                  <span className="block font-display text-base font-black leading-tight text-electric-700">
                    {formatPrice(d.priceFrom)}
                  </span>
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
