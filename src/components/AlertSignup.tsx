"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

/** Requirement/price alert signup — email capture the live site lacks. */
export function AlertSignup({ slug, destinationName }: { slug: string; destinationName: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
        Stay updated
      </p>
      <p className="mt-1 text-sm font-semibold text-ink">
        Get notified when {destinationName} requirements or fees change
      </p>
      {state === "done" ? (
        <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
          ✓ You&apos;re on the list. We&apos;ll email {email} on any change.
        </p>
      ) : (
        <form
          className="mt-3 flex gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setState("loading");
            const res = await fetch("/api/session", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ email, slug }),
            }).catch(() => null);
            if (res?.ok) {
              track("alert_subscribe", { destination: slug });
              setState("done");
            } else setState("error");
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email for requirement alerts"
            className="h-11 min-w-0 flex-1 rounded-xl border border-line px-3 text-sm outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
          />
          <button
            type="submit"
            disabled={state === "loading"}
            className="h-11 shrink-0 rounded-xl bg-ink px-4 text-sm font-bold text-white transition hover:bg-electric-600 disabled:opacity-60"
          >
            {state === "loading" ? "…" : "Notify me"}
          </button>
        </form>
      )}
      {state === "error" && (
        <p className="mt-2 text-xs font-semibold text-red-600">Could not save — try again.</p>
      )}
    </div>
  );
}
