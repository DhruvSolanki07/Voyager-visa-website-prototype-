import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partner with us",
  description: "White-glove visa handling for travel agents and partners with a dedicated dashboard.",
};

export default function PartnersPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Travel agents & partners
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        White-glove visa handling for your clients with a partner dashboard and dedicated support.
      </p>

      <div className="mt-8 space-y-4">
        {[
          ["Submit on behalf of clients", "Add your clients as travellers under your partner account — full checklists, instant file validation and human review included."],
          ["Partner pricing", "Transparent slab pricing with your margin shown per application, settled monthly."],
          ["Status for every file", "Track each client's application through all five stages; your clients can also track with their own reference."],
          ["Escalation line", "A direct WhatsApp line to the documentation team for urgent departures."],
        ].map(([t, b]) => (
          <div key={t} className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-bold text-ink">{t}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{b}</p>
          </div>
        ))}
      </div>

      <Link
        href="/contact"
        className="mt-8 inline-flex h-12 items-center rounded-xl bg-ink px-6 text-sm font-bold text-white transition hover:bg-electric-600"
      >
        Become a partner
      </Link>
    </div>
  );
}
