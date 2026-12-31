import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works: Online Visa Application Steps",
  description:
    "Seven honest steps from picking a destination to downloading your approved visa — no black boxes, no fake countdown timers.",
};

const STEPS: [string, string][] = [
  [
    "Pick destination & visa",
    "Choose purpose, entry type and processing speed. Every option shows stay period, validity, realistic processing time and one all-inclusive price. Your travel date is checked against the minimum processing window on the spot — before you pay anything.",
  ],
  [
    "Create your account",
    "Email and password with verification — your application, documents and visa live securely in one place.",
  ],
  [
    "Add travellers",
    "Guided forms validate passport numbers, dates and contact details as you type. One adult is marked primary applicant; children are priced and checklisted correctly.",
  ],
  [
    "Upload documents",
    "A per-traveller checklist tells you exactly what to upload, in which format and size. Files are scanned and checked instantly — file type, size, photo dimensions, passport validity — and our documentation team then reviews each one by hand.",
  ],
  [
    "Review & pay",
    "A single screen shows travellers, documents and the full price breakdown. Pay by UPI, card or net banking — only after everything is complete.",
  ],
  [
    "We process",
    "Your file is submitted through our processing network. Track every stage in your account: Preparing, Submitted, Processing, Decision, Done — with email, SMS and WhatsApp updates at each change.",
  ],
  [
    "Decision & download",
    "Approved visas are delivered to your account as secure downloads. If a decision goes the other way, we tell you plainly and advise on next steps.",
  ],
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        How Voyara works
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Seven honest steps. No black boxes, no fake countdown timers, no promises nobody can keep.
      </p>

      <ol className="mt-8 space-y-5">
        {STEPS.map(([title, body], i) => (
          <li key={title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-black text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-display text-lg font-black text-ink">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 text-center">
        <Link
          href="/visas"
          className="inline-flex h-12 items-center rounded-xl bg-ink px-8 text-sm font-bold text-white transition hover:bg-electric-600"
        >
          Find my visa
        </Link>
      </div>
    </div>
  );
}
