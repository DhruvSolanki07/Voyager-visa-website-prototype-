"use client";

import { useState } from "react";
import Link from "next/link";
import { StageTimeline } from "@/components/StageTimeline";
import { track } from "@/lib/analytics";

type Result = {
  ref: string;
  destination: string;
  stage: string;
  updatedAt: string;
  travelDate: string;
  travellers: number;
  stageIndex: number;
};

export function TrackClient() {
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribe, setSubscribe] = useState<"idle" | "done">("idle");

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    const res = await fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ref, email }),
    }).catch(() => null);
    setLoading(false);
    if (!res?.ok) {
      setError("No application matches that reference and email.");
      track("track_lookup", { result: "fail" });
      return;
    }
    const data = (await res.json()) as Result;
    setResult(data);
    track("track_lookup", { result: "ok", stage: data.stage });
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
      <form onSubmit={lookup} className="space-y-4">
        <div>
          <label htmlFor="ref" className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Application reference
          </label>
          <input
            id="ref"
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            required
            placeholder="VOY-2026-A1B2C3D4"
            className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 font-mono text-sm font-semibold uppercase text-ink outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Email used on the application
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 text-sm font-semibold text-ink outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-ink text-sm font-bold text-white transition hover:bg-electric-600 disabled:opacity-60"
        >
          {loading ? "Checking…" : "Check status"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-6 border-t border-line pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                {result.ref}
              </p>
              <p className="font-display text-xl font-black text-ink">{result.destination} visa</p>
            </div>
            <span className="rounded-full bg-electric-50 px-3 py-1 text-xs font-bold text-electric-700">
              {result.stage}
            </span>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-50 p-4">
            <StageTimeline current={result.stage} />
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Travellers</dt>
              <dd className="font-semibold text-ink">{result.travellers}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Travel date</dt>
              <dd className="font-semibold text-ink">{result.travelDate}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Last update</dt>
              <dd className="font-semibold text-ink">
                {new Date(result.updatedAt).toLocaleString("en-IN", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </dd>
            </div>
          </dl>

          {/* Track-page subscription: updates without logging in */}
          <div className="mt-5 rounded-xl border border-line bg-slate-50 p-4">
            {subscribe === "done" ? (
              <p className="text-sm font-semibold text-emerald-700">
                ✓ Updates for {result.ref} will be sent to {email} at every stage change.
              </p>
            ) : (
              <>
                <p className="text-sm font-semibold text-ink">
                  Get an email at every stage change — no login needed.
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch("/api/session", {
                      method: "POST",
                      headers: { "content-type": "application/json" },
                      body: JSON.stringify({ email }),
                    }).catch(() => {});
                    track("track_subscribe", { ref: result.ref });
                    setSubscribe("done");
                  }}
                  className="mt-2 h-10 rounded-xl border border-ink px-4 text-sm font-bold text-ink transition hover:bg-ink hover:text-white"
                >
                  Email me updates
                </button>
              </>
            )}
          </div>

          <p className="mt-4 text-center text-sm">
            <Link href="/account" className="font-bold text-electric-700 hover:underline">
              Open full account dashboard →
            </Link>
          </p>
        </div>
      )}

      <p className="mt-5 text-xs text-slate-500">
        For document-level detail, sign in to your account. Status shown here is a summary only.
      </p>
    </div>
  );
}
