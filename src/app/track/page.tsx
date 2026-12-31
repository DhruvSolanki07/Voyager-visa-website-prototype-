import type { Metadata } from "next";
import { TrackClient } from "./TrackClient";

export const metadata: Metadata = {
  title: "Track your visa application",
  description:
    "Enter your Voyara reference and email to see your application stage — no login needed.",
};

export default function TrackPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Track your application
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Enter your Voyara reference (like <code className="font-mono font-bold">VOY-2026-A1B2C3D4</code>)
        and the email used on the application.
      </p>

      <div className="mt-4 rounded-xl border border-electric-200 bg-electric-50 p-4 text-sm text-electric-700">
        <p className="font-bold">Prototype demo logins</p>
        <p className="mt-1 font-mono text-xs leading-5">
          VOY-2026-A1B2C3D4 · demo@voyara.com — Processing
          <br />
          VOY-2026-K9L8M7N6 · demo@voyara.com — Done (visa downloadable)
          <br />
          VOY-2026-Q1R2S3T4 · demo@voyara.com — Preparing (1 document rejected)
        </p>
      </div>

      <div className="mt-6">
        <TrackClient />
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        Need help? Email{" "}
        <a href="mailto:support@voyara.com" className="font-semibold text-electric-700 underline">
          support@voyara.com
        </a>{" "}
        or{" "}
        <a
          href="https://wa.me/919724524455"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-electric-700 underline"
        >
          message us on WhatsApp
        </a>
        .
      </p>
    </div>
  );
}
