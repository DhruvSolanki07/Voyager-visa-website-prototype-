"use client";

import { useState } from "react";
import { DestinationCombobox } from "./DestinationCombobox";

/** Home-hero search pill: dropdown suggestions + plain /visas?q= fallback submit. */
export function HeroSearch() {
  const [q, setQ] = useState("");

  return (
    <form
      action="/visas"
      className="mt-8 flex max-w-xl items-center gap-1 rounded-full border-2 border-ink bg-white p-1.5 shadow-[6px_6px_0_0_var(--color-ink)]"
    >
      <DestinationCombobox
        name="q"
        value={q}
        onChange={setQ}
        placeholder="Where are you headed?"
        ariaLabel="Search destination country"
        className="h-11 w-full min-w-0 bg-transparent px-4 text-base font-medium text-ink outline-none placeholder:text-stone-400"
      />
      <button
        type="submit"
        className="h-11 shrink-0 rounded-full bg-electric-600 px-6 text-sm font-bold text-white transition hover:bg-electric-700"
      >
        Find my visa
      </button>
    </form>
  );
}
