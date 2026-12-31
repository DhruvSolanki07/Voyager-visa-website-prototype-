import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete account",
  description: "Request deletion of your Voyara account and personal data.",
};

export default function DeleteAccountPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Delete your account
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          You can ask us to delete your account and the personal data we no longer need to keep.
          Write to{" "}
          <a href="mailto:privacy@voyara.com" className="font-bold text-electric-700 underline">
            privacy@voyara.com
          </a>{" "}
          from the email address linked to your account with the subject line “Delete account”.
        </p>
        <p>
          We acknowledge within 48 hours and aim to complete deletion within 30 days. Where the law
          requires us to keep some information — for example tax records for an application you paid
          for, or details needed for an open complaint — we will tell you what we keep and why.
        </p>
        <p>
          If an application is in progress, deleting your account may stop us from continuing it; a
          deletion request does not by itself cancel a paid application. To cancel, use the Refunds
          &amp; Cancellation process first.
        </p>
      </div>
      <a
        href="mailto:privacy@voyara.com?subject=Delete%20account"
        className="mt-8 inline-flex h-12 items-center rounded-xl bg-ink px-6 text-sm font-bold text-white hover:bg-electric-600"
      >
        Email privacy@voyara.com
      </a>
    </div>
  );
}
