import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About Voyara" };

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        About Voyara
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          Voyara is an online visa facilitation service for travellers from India, operated by{" "}
          <strong>Blueharbor Travel Private Limited</strong> (CIN U63040KL2020PTC064213),
          incorporated in India with its registered office in Kochi, Kerala and operations in Bengaluru.
        </p>
        <p>
          We are <strong>not</strong> an embassy, consulate, government body or visa application
          centre, and we are not affiliated with or endorsed by any of them. Grant or refusal of any
          visa is always at the sole discretion of the issuing authority.
        </p>
        <p>
          What we do: clear requirements and all-inclusive pricing on every destination, per-purpose
          document checklists with sample formats, instant file validation before you submit, human
          review of every document by our documentation team, and visible status at all five stages
          of your application.
        </p>
        <p>
          What we will never do: ask for your password, OTP, card number, CVV or UPI PIN — on
          WhatsApp, email, phone or anywhere else. Payments happen only on the secure payment page
          inside your application.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["12,400+", "travellers served"],
          ["83", "destinations covered"],
          ["Mon–Sat", "support hours, 9:30–18:30 IST"],
        ].map(([n, l]) => (
          <div key={l} className="rounded-2xl border border-line bg-white p-5 text-center">
            <p className="font-display text-2xl font-black text-ink">{n}</p>
            <p className="mt-1 text-xs text-slate-500">{l}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center">
        <span className="sample-badge">Sample data — prototype</span>
      </p>

      <div className="mt-8 flex gap-3">
        <Link
          href="/visas"
          className="flex h-12 items-center rounded-xl bg-ink px-6 text-sm font-bold text-white hover:bg-electric-600"
        >
          Explore destinations
        </Link>
        <Link
          href="/contact"
          className="flex h-12 items-center rounded-xl border border-ink px-6 text-sm font-bold text-ink hover:bg-ink hover:text-white"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
