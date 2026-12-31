import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refunds & Cancellation Policy",
  description:
    "When you can cancel a Voyara application, which fees are refundable, and how long approved refunds take.",
};

export default function RefundCancellationPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Refunds &amp; cancellation policy
      </h1>
      <p className="mt-1 text-xs font-semibold text-slate-500">
        Last updated: 19 December 2026 · Effective 20 December 2026
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          This policy applies to services paid for on or after the effective date
          shown above. Each application paid for before that date continues to be
          governed by the Refund and Cancellation Policy shown to you when you paid
          for it.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          1. Cancellation Policy
        </h2>
        <p>
          Applicants may request cancellation of their visa application subject to
          the following processing stages:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Pre-Submission:</strong> Applications cancelled prior to document
            verification or submission to partner/embassy channels are eligible for
            cancellation.
          </li>
          <li>
            <strong>Post-Submission:</strong> Once an application is submitted to
            government visa systems or embassy channels, cancellation is no longer
            possible.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          2. Service Fee Refund Rules
        </h2>
        <p>Refund requests are processed according to the fee structure breakdown:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Government &amp; Embassy Fees:</strong> Government visa fees and
            official embassy charges are non-refundable under all circumstances once
            paid.
          </li>
          <li>
            <strong>Voyara Service Fee:</strong> If an application is cancelled
            prior to verification and partner processing, the service fee may be
            refunded after deducting administrative handling charges.
          </li>
          <li>
            <strong>Visa Rejection:</strong> In the event of visa refusal or
            rejection by diplomatic authorities, government fees and service charges
            are strictly non-refundable.
          </li>
        </ul>
        <p>
          Where a destination page or offer shown to you before you paid made a
          specific refund promise for your application, that promise applies to your
          application.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          3. Refund Processing Timeline
        </h2>
        <p>
          Approved refunds will be credited back to the original payment method
          (Credit/Debit Card, Net Banking, or UPI) within 5 to 7 business days from
          the date of approval.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          4. How to Request a Cancellation or Refund
        </h2>
        <p>
          To request a cancellation or refund, submit a ticket through our Customer
          Support Portal or email us at{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          with your Application Reference Number. If you booked for more than one
          applicant, tell us which applicants the request is for. For questions about
          payments, invoices or refund status, you can also write to{" "}
          <a href="mailto:billing@voyara.com" className="underline">
            billing@voyara.com
          </a>{" "}
          or send a WhatsApp message to +91 97245 24455 (WhatsApp Support – Messages
          Only; we do not offer voice-call support at present). Your request is
          treated as received at the time your ticket, email or WhatsApp message
          reaches us. We acknowledge your request within 48 hours and give you a
          reference for it, such as your ticket number.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">5. Complaints</h2>
        <p>
          If you are not satisfied with our decision, you can contact our Grievance
          Officer at{" "}
          <a href="mailto:grievance@voyara.com" className="underline">
            grievance@voyara.com
          </a>{" "}
          (see our{" "}
          <Link href="/grievance-policy" className="underline">
            Grievance Policy
          </Link>
          ). You can also use any remedy available to you under consumer protection
          law, including the National Consumer Helpline (1915) and the consumer
          commissions.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          6. Your Rights Under Law
        </h2>
        <p>
          Nothing in this policy limits any right you have under the Consumer
          Protection Act, 2019 or any other law, or under rules of the Reserve Bank
          of India for failed payment transactions. Where the law gives you a better
          outcome or a shorter time limit, the law applies.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          7. Changes to This Policy
        </h2>
        <p>
          We may update this policy from time to time. The version shown to you when
          you paid applies to that application, and changes are never applied to
          earlier applications. Previous versions of this policy are available on
          request from{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
