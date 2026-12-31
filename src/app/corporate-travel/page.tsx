import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Corporate travel visa handling",
  description: "Centralised billing, traveller rosters, GST invoicing and priority handling for teams that travel.",
};

export default function CorporatePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Corporate travel
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Centralised billing, traveller rosters and priority handling for teams that travel. GST
        invoicing included.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          ["One dashboard", "Every traveller's application, stage and document status on one screen — no chasing individuals for updates."],
          ["Centralised billing", "Single invoice with GST, cost centres per team, and payment on account for repeat corporates."],
          ["Priority handling", "Applications from corporate accounts jump the documentation queue; same-day submission where the authority allows."],
          ["Visa register", "Passport and visa expiry tracking across the roster, with renewal reminders before anyone is grounded."],
          ["Policy checklists", "Per-destination document standards so every file your employees send is right the first time."],
          ["Dedicated support", "A named point of contact on WhatsApp and email during support hours."],
        ].map(([t, b]) => (
          <div key={t} className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-bold text-ink">{t}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{b}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-ink p-6 text-white">
        <h2 className="font-display text-xl font-black">Get a corporate account</h2>
        <p className="mt-2 text-sm text-slate-300">
          Tell us your team size and typical destinations — we&apos;ll set up billing and a roster
          within one business day.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex h-12 items-center rounded-xl bg-white px-6 text-sm font-bold text-ink transition hover:bg-electric-600 hover:text-white"
        >
          Talk to sales
        </Link>
      </div>
    </div>
  );
}
