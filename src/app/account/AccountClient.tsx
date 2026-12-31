"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StageTimeline } from "@/components/StageTimeline";
import { formatPrice } from "@/lib/format";
import { track } from "@/lib/analytics";

type Doc = { key: string; fileName: string; status: string; issue?: string };
type Notif = { id: string; channel: string; title: string; body: string; at: string };
type App = {
  ref: string;
  destinationSlug: string;
  destinationName: string;
  stage: string;
  price: number;
  travelDate: string;
  updatedAt: string;
  documents: Doc[];
  notifications: Notif[];
  visaFile?: string;
  travellers: { fullName: string; type: string }[];
};

const STAGES = ["Preparing", "Submitted", "Processing", "Decision", "Done"];

export function AccountClient({ applications }: { applications: App[] }) {
  const router = useRouter();
  const [apps, setApps] = useState(applications);
  const [busy, setBusy] = useState("");

  async function advance(ref: string, stage: string) {
    setBusy(ref);
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ref, stage }),
    }).catch(() => null);
    setBusy("");
    if (res?.ok) {
      const data = (await res.json()) as { application: App };
      setApps((list) => list.map((a) => (a.ref === ref ? data.application : a)));
      track("stage_advance", { ref, stage });
      router.refresh();
    }
  }

  async function approveDoc(ref: string, key: string) {
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ref, action: "approve_doc", key }),
    }).catch(() => null);
    if (res?.ok) {
      const data = (await res.json()) as { application: App };
      setApps((list) => list.map((a) => (a.ref === ref ? data.application : a)));
    }
  }

  if (apps.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-line bg-slate-50 p-10 text-center">
        <p className="font-display text-xl font-black text-ink">No applications yet</p>
        <p className="mt-2 text-sm text-slate-500">
          Start your first application — the checklist does the hard part.
        </p>
        <Link
          href="/visas"
          className="mt-5 inline-flex h-12 items-center rounded-xl bg-ink px-6 text-sm font-bold text-white hover:bg-electric-600"
        >
          Find my visa
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {apps.map((a) => {
        const idx = STAGES.indexOf(a.stage);
        const next = STAGES[idx + 1];
        const rejected = a.documents.filter((d) => d.status === "rejected");
        return (
          <article key={a.ref} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">{a.ref}</p>
                <h2 className="font-display text-xl font-black text-ink">
                  <Link href={`/visas/${a.destinationSlug}`} className="hover:text-electric-700">
                    {a.destinationName}
                  </Link>{" "}
                  visa · {a.travellers.length} traveller{a.travellers.length > 1 ? "s" : ""}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Travel {a.travelDate} · {formatPrice(a.price)} paid
                </p>
              </div>
              <span className="rounded-full bg-electric-50 px-3 py-1 text-xs font-bold text-electric-700">
                {a.stage}
              </span>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 p-4">
              <StageTimeline current={a.stage} />
            </div>

            {/* demo controls */}
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-amber-300 bg-amber-50 p-3">
              <span className="sample-badge">Demo controls</span>
              {next && (
                <button
                  type="button"
                  disabled={busy === a.ref}
                  onClick={() => advance(a.ref, next)}
                  className="rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-white hover:bg-electric-600 disabled:opacity-50"
                >
                  Advance to “{next}” →
                </button>
              )}
              {a.stage === "Done" && a.visaFile && (
                <span className="rounded-lg border border-emerald-600 px-3 py-1.5 text-xs font-bold text-emerald-700">
                  ↓ {a.visaFile} (mock download)
                </span>
              )}
            </div>

            {/* documents */}
            <div className="mt-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Documents</p>
              <ul className="mt-2 space-y-2">
                {a.documents.map((d) => (
                  <li key={d.key} className="rounded-xl border border-line p-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-ink">
                        {d.key} · <span className="font-mono text-xs text-slate-500">{d.fileName}</span>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          d.status === "approved"
                            ? "bg-emerald-100 text-emerald-700"
                            : d.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {d.status}
                      </span>
                    </div>
                    {d.issue && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">⚠ {d.issue}</p>
                    )}
                    {d.status === "rejected" && (
                      <button
                        type="button"
                        onClick={() => approveDoc(a.ref, d.key)}
                        className="mt-2 rounded-lg border border-ink px-3 py-1.5 text-xs font-bold text-ink hover:bg-ink hover:text-white"
                      >
                        Re-upload fixed file (demo)
                      </button>
                    )}
                  </li>
                ))}
                {a.documents.length === 0 && (
                  <li className="text-sm text-slate-500">No documents yet — start the application.</li>
                )}
              </ul>
              {rejected.length > 0 && (
                <p className="mt-2 text-xs font-bold text-red-600">
                  {rejected.length} document needs attention before we can submit.
                </p>
              )}
            </div>

            {/* notifications */}
            <div className="mt-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Updates sent to you
              </p>
              <ul className="mt-2 space-y-2">
                {a.notifications.map((n) => (
                  <li key={n.id} className="rounded-xl bg-slate-50 p-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-ink px-1.5 py-0.5 text-[10px] font-black uppercase text-white">
                        {n.channel}
                      </span>
                      <span className="text-sm font-bold text-ink">{n.title}</span>
                      <span className="ml-auto text-[11px] text-slate-400">
                        {new Date(n.at).toLocaleString("en-IN", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{n.body}</p>
                  </li>
                ))}
                {a.notifications.length === 0 && (
                  <li className="text-sm text-slate-500">No updates yet.</li>
                )}
              </ul>
            </div>
          </article>
        );
      })}

      <p className="text-center text-sm text-slate-500">
        <Link href="/demo/emails" className="font-bold text-electric-700 hover:underline">
          Preview all lifecycle notification templates →
        </Link>
      </p>
    </div>
  );
}
