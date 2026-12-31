import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lifecycle notification previews",
  description: "Prototype: every automated message Voyara sends, rendered as cards.",
};

type T = { channel: "email" | "sms" | "whatsapp"; subject: string; body: string; trigger: string };

const TEMPLATES: T[] = [
  {
    trigger: "Signup with no payment · +2 hours",
    channel: "email",
    subject: "Your Dubai checklist is ready — 3 documents, 10 minutes",
    body: "Hi Aarav, you started a Dubai e-visa application but haven't finished. Your document checklist is saved: photograph (35×45 mm), passport front & last page, hotel voucher. Most applicants finish in under 10 minutes. → Continue your application",
  },
  {
    trigger: "Payment received · immediate",
    channel: "email",
    subject: "Payment received — ₹3,449 · VOY-2026-A1B2C3D4",
    body: "We have your payment for the Dubai e-visa. Nothing else is needed from you right now — we'll email you the moment your documents pass review. Expected decision: 4–5 business days after submission.",
  },
  {
    trigger: "Document rejected · instant",
    channel: "email",
    subject: "Action needed: 1 document rejected (VOY-2026-Q1R2S3T4)",
    body: "Your bank statement does not meet the checklist — it is 7 months old. Upload the last 6 months with a bank stamp and we'll continue immediately. Your place in the queue is held for 72 hours.",
  },
  {
    trigger: "Stage change → Submitted",
    channel: "sms",
    subject: "VOY-2026-A1B2C3D4 submitted",
    body: "Voyara: your Dubai visa application has been submitted. Track: voyara.com/track — reference VOY-2026-A1B2C3D4.",
  },
  {
    trigger: "Stage change → Decision",
    channel: "whatsapp",
    subject: "Decision received on VOY-2026-K9L8M7N6",
    body: "Good news — a decision has been received on your Thailand application. Open your account to download the approved visa. Valid until your travel date. 🎉",
  },
  {
    trigger: "Visa expiry · 30 days before",
    channel: "email",
    subject: "Your Dubai visa expires in 30 days — travelling again?",
    body: "Your UAE e-visa (VOY-2026-A1B2C3D4) expires on 14 Feb. If you have another trip planned, applying now takes 4–5 business days — and returning applicants skip the document walkthrough.",
  },
  {
    trigger: "No new application · +60 days after trip",
    channel: "email",
    subject: "Where next? 3 destinations from ₹249",
    body: "You last travelled to Thailand with Voyara. Travellers like you also loved Sri Lanka (₹249, 1–2 days) and Malaysia (₹249, 1–2 days). Both fully online — no passport submission.",
  },
];

const CHANNEL_STYLE: Record<string, string> = {
  email: "bg-blue-100 text-blue-800",
  sms: "bg-violet-100 text-violet-800",
  whatsapp: "bg-emerald-100 text-emerald-800",
};

export default function EmailPreviewsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <p className="sample-badge">Prototype — messages are not actually sent</p>
      <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Lifecycle notifications
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Every automated message in the lifecycle, with its trigger. On the live site none of these
        exist yet — stage changes are silent.
      </p>

      <ul className="mt-8 space-y-5">
        {TEMPLATES.map((t) => (
          <li key={t.subject} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-black uppercase ${CHANNEL_STYLE[t.channel]}`}>
                {t.channel}
              </span>
              <span className="text-xs font-semibold text-slate-500">{t.trigger}</span>
            </div>
            <p className="mt-3 font-bold text-ink">{t.subject}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 rounded-2xl border border-line bg-slate-50 p-5 text-sm text-slate-600">
        <p className="font-bold text-ink">Where these fire in the prototype</p>
        <p className="mt-1">
          Payment, rejection, submission and decision messages are written to the in-app
          notification log — open{" "}
          <Link href="/account" className="font-bold text-electric-700 underline">
            My account
          </Link>{" "}
          after advancing a demo application&apos;s stage. Expiry and win-back emails are
          preview-only.
        </p>
      </div>
    </div>
  );
}
