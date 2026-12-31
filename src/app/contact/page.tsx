import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Voyara: Visa Application Support",
  description:
    "Support hours Mon–Sat 9:30 AM – 6:30 PM IST. Email, WhatsApp (messages only) or the contact form.",
};

// Shows a ?sent= confirmation after redirect — per-request.
export const instant = false;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const sent = (await searchParams).sent;
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Talk to us
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Application question, new destination request, corporate account or partnership — this is the
        right place.
      </p>

      <dl className="mt-6 space-y-3 rounded-2xl border border-line bg-white p-5 text-sm">
        <div className="flex gap-3">
          <dt className="w-32 shrink-0 font-extrabold uppercase tracking-wider text-slate-400">Support hours</dt>
          <dd className="font-semibold text-ink">Monday–Saturday, 09:30–18:30 IST</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-32 shrink-0 font-extrabold uppercase tracking-wider text-slate-400">Email</dt>
          <dd>
            <a href="mailto:support@voyara.com" className="font-semibold text-electric-700 underline">
              support@voyara.com
            </a>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-32 shrink-0 font-extrabold uppercase tracking-wider text-slate-400">WhatsApp</dt>
          <dd>
            <a
              href="https://wa.me/919724524455"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-electric-700 underline"
            >
              +91 97245 24455
            </a>{" "}
            <span className="text-xs text-slate-500">(messages only — no voice calls)</span>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-32 shrink-0 font-extrabold uppercase tracking-wider text-slate-400">Location</dt>
          <dd className="font-semibold text-ink">Bengaluru, India (registered: Kochi, Kerala)</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-32 shrink-0 font-extrabold uppercase tracking-wider text-slate-400">Existing apps</dt>
          <dd className="font-semibold text-ink">
            Fastest route: message us from your account support area — it links your case automatically.
          </dd>
        </div>
      </dl>

      {sent === "1" && (
        <p
          role="status"
          className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"
        >
          ✓ Message received — reference VOY-L-2026-0042. We acknowledge within 48 hours.
        </p>
      )}

      <ContactForm />

      <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs font-semibold text-amber-800">
        Never send passport copies, passwords, OTPs, card numbers or UPI PINs by email or WhatsApp.
        Upload documents only inside your application.
      </p>
    </div>
  );
}

function ContactForm() {
  return (
    <form
      action="/api/contact"
      method="POST"
      className="mt-8 space-y-4 rounded-2xl border border-line bg-white p-5"
    >
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
        Contact form — prototype stores nothing
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Your name"
          aria-label="Your name"
          className="h-12 rounded-xl border border-line px-3 text-sm font-semibold outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          aria-label="Email"
          className="h-12 rounded-xl border border-line px-3 text-sm font-semibold outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
        />
      </div>
      <select
        name="topic"
        aria-label="Topic"
        className="h-12 w-full rounded-xl border border-line px-3 text-sm font-semibold outline-none focus:border-electric-600"
      >
        <option>Question about an application</option>
        <option>Request a new destination</option>
        <option>Corporate account</option>
        <option>Partnership</option>
        <option>Something else</option>
      </select>
      <textarea
        name="message"
        required
        rows={4}
        placeholder="How can we help?"
        aria-label="Message"
        className="w-full rounded-xl border border-line p-3 text-sm font-semibold outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
      />
      <button
        type="submit"
        className="h-12 rounded-xl bg-ink px-8 text-sm font-bold text-white transition hover:bg-electric-600"
      >
        Send message
      </button>
      <p className="text-xs text-slate-500">
        You receive a reference like VOY-L-XXXXXX. Acknowledgement within 48 hours.
      </p>
    </form>
  );
}
