import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";

export const metadata: Metadata = {
  title: "Help centre",
  description: "Answers about applications, documents, payments, refunds and tracking.",
};

const FAQS = [
  {
    q: "How do I check my application status?",
    a: "Open Track application and enter your reference (VOY-2026-…) plus the email you applied with — no login needed. For document-level detail, sign in to your account.",
  },
  {
    q: "My document was rejected — what now?",
    a: "The rejection reason is shown next to the file in your account, in plain language. Fix the file and re-upload — your place in the queue is held. If the reason is unclear, message support on WhatsApp.",
  },
  {
    q: "When is my money refunded?",
    a: "Pre-submission cancellations may refund the service fee after administrative charges. Once submitted to the authority, government fees are non-refundable. Approved refunds reach your original payment method within 5–7 business days. Full rules: Refunds & Cancellation.",
  },
  {
    q: "How quickly will support reply?",
    a: "General questions: within one business day during support hours (Mon–Sat, 9:30 AM – 6:30 PM IST). Complaints are acknowledged within 48 hours with a reference number.",
  },
  {
    q: "Can I send documents over WhatsApp or email?",
    a: "No — never send passport copies by WhatsApp or email. Upload documents only inside your application. Voyara staff will never ask for your password, OTP, CVV or UPI PIN.",
  },
];

export default function HelpPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Help centre
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Fastest route for an existing application: message us from your account — it links your case
        automatically.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          ["/track", "Track an application", "Reference + email, no login"],
          ["https://wa.me/919724524455", "WhatsApp us", "Messages only · Mon–Sat"],
          ["mailto:support@voyara.com", "Email support", "Reply within 1 business day"],
        ].map(([href, title, sub]) => (
          <a
            key={title}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="rounded-2xl border border-line bg-white p-4 transition hover:border-electric-600 hover:shadow-md"
          >
            <p className="font-bold text-ink">{title}</p>
            <p className="mt-1 text-xs text-slate-500">{sub}</p>
          </a>
        ))}
      </div>

      <h2 className="mb-4 mt-10 font-display text-xl font-black text-ink">Common questions</h2>
      <FaqList items={FAQS} />

      <p className="mt-8 text-sm text-slate-500">
        Not solved?{" "}
        <Link href="/contact" className="font-bold text-electric-700 underline">
          Contact us
        </Link>{" "}
        or escalate to our Grievance Officer — acknowledged in 48 hours, resolved within one month.
      </p>
    </div>
  );
}
