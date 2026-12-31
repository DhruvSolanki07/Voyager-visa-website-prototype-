"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatPrice, formatProcessing } from "@/lib/format";
import {
  checkFileSize,
  checkFileType,
  checkNameMatchesPassport,
  checkPassportExpiry,
  checkPassportNumber,
  checkPhotoDimensions,
} from "@/lib/validation";
import { track } from "@/lib/analytics";

type Option = {
  id: string;
  name: string;
  stay: string;
  entries: string;
  processingMin: number;
  processingMax: number;
  price: number;
};
type Doc = { key: string; title: string; bullets: string[]; sample: string };
type Traveller = {
  fullName: string;
  passportNumber: string;
  passportExpiry: string;
  dob: string;
  type: "adult" | "child" | "infant";
};
type Issue = { field: string; messages: string[] };

const STEPS = ["Option", "Travellers", "Documents", "Review", "Pay"] as const;

const emptyTraveller = (): Traveller => ({
  fullName: "",
  passportNumber: "",
  passportExpiry: "",
  dob: "",
  type: "adult",
});

export function ApplyWizard({
  slug,
  destinationName,
  options,
  preselected,
  requiredDocs,
}: {
  slug: string;
  destinationName: string;
  options: Option[];
  preselected: string;
  requiredDocs: Doc[];
}) {
  const [step, setStep] = useState(0);
  const [optionId, setOptionId] = useState(preselected);
  const [travelDate, setTravelDate] = useState("");
  const [email, setEmail] = useState("");
  const [travellers, setTravellers] = useState<Traveller[]>([emptyTraveller()]);
  const [uploads, setUploads] = useState<Record<string, { file: File; issues: string[] }>>({});
  const [submitting, setSubmitting] = useState(false);
  const [ref, setRef] = useState<string | null>(null);

  const option = options.find((o) => o.id === optionId)!;

  const price = useMemo(
    () =>
      travellers.reduce(
        (sum, t) =>
          sum +
          (t.type === "adult" ? option.price : t.type === "child" ? Math.round(option.price * 0.6) : 0),
        0,
      ),
    [travellers, option],
  );

  function validateTravellers(): Issue[] {
    return travellers.flatMap((t, i) => {
      const issues: string[] = [];
      const name = checkNameMatchesPassport(t.fullName, t.fullName);
      if (!name.ok) issues.push(...name.issues);
      const p = checkPassportNumber(t.passportNumber);
      if (!p.ok) issues.push(...p.issues);
      const exp = checkPassportExpiry(t.passportExpiry, travelDate);
      if (!exp.ok) issues.push(...exp.issues);
      if (!t.dob) issues.push("Date of birth is required.");
      return issues.length ? [{ field: `Traveller ${i + 1} (${t.fullName || "unnamed"})`, messages: issues }] : [];
    });
  }

  async function onUpload(key: string, file: File) {
    const issues: string[] = [];
    const type = checkFileType(file);
    if (!type.ok) issues.push(...type.issues);
    const size = checkFileSize(file);
    if (!size.ok) issues.push(...size.issues);
    if (key === "photograph" && type.ok && size.ok) {
      const dims = await checkPhotoDimensions(file);
      if (!dims.ok) issues.push(...dims.issues);
    }
    setUploads((u) => ({ ...u, [key]: { file, issues } }));
    track("document_upload", { doc: key, result: issues.length ? "rejected" : "ok" });
  }

  async function submit() {
    setSubmitting(true);
    track("payment_mock", { option: optionId, price: String(price) });
    const res = await fetch("/api/apply", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email,
        destinationSlug: slug,
        optionId,
        travelDate,
        travellers,
        documents: requiredDocs
          .filter((d) => uploads[d.key])
          .map((d) => ({ key: d.key, fileName: uploads[d.key].file.name, status: "uploaded" as const })),
      }),
    }).catch(() => null);
    setSubmitting(false);
    if (res?.ok) {
      const data = (await res.json()) as { ref: string };
      setRef(data.ref);
      setStep(5);
    } else {
      alert("Something went wrong creating the application. Try again.");
    }
  }

  if (step === 5 && ref) {
    return (
      <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <p className="text-4xl" aria-hidden="true">✓</p>
        <h2 className="mt-2 font-display text-2xl font-black text-ink">Application created</h2>
        <p className="mt-1 text-sm text-slate-600">
          Your reference is <span className="font-mono font-bold text-ink">{ref}</span>. A payment
          receipt and document checklist have been emailed to {email}.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/account"
            className="flex h-12 items-center justify-center rounded-xl bg-ink px-6 text-sm font-bold text-white hover:bg-electric-600"
          >
            Track in my account
          </Link>
          <Link
            href="/track"
            className="flex h-12 items-center justify-center rounded-xl border border-ink px-6 text-sm font-bold text-ink hover:bg-ink hover:text-white"
          >
            Use track page
          </Link>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Demo: the seeded applications under VOY-2026-… show every later stage, including a
          rejected document and a downloadable visa.
        </p>
      </div>
    );
  }

  const travellerIssues = validateTravellers();
  const allDocsUploaded = requiredDocs.every((d) => uploads[d.key] && uploads[d.key].issues.length === 0);
  const docsMissing = requiredDocs.filter((d) => !uploads[d.key]);
  const docsRejected = requiredDocs.filter((d) => uploads[d.key]?.issues.length);

  return (
    <div className="mt-8">
      {/* progress */}
      <ol className="mb-8 flex gap-1" aria-label="Application progress">
        {STEPS.map((s, i) => (
          <li key={s} className="flex-1">
            <div
              className={`h-1.5 rounded-full ${i <= step ? "bg-electric-600" : "bg-line"}`}
              aria-hidden="true"
            />
            <p className={`mt-1.5 text-[11px] font-bold ${i === step ? "text-ink" : "text-slate-400"}`}>
              {i + 1}. {s}
            </p>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <section className="space-y-5">
          <h2 className="font-display text-xl font-black text-ink">Choose your option</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {options.map((o) => (
              <label
                key={o.id}
                className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                  optionId === o.id ? "border-electric-600 bg-electric-50" : "border-line bg-white hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="option"
                  className="sr-only"
                  checked={optionId === o.id}
                  onChange={() => setOptionId(o.id)}
                />
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-black text-ink">{o.name}</span>
                  <span className="font-display text-lg font-black text-electric-700">
                    {formatPrice(o.price)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {formatProcessing(o.processingMin, o.processingMax)} · {o.stay} · {o.entries}
                </p>
              </label>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="travel" className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Travel date
              </label>
              <input
                id="travel"
                type="date"
                required
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 text-sm font-semibold outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Email for updates
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 text-sm font-semibold outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={!travelDate || !email}
            onClick={() => {
              track("apply_step", { step: "option" });
              setStep(1);
            }}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-ink text-sm font-bold text-white transition hover:bg-electric-600 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:px-8"
          >
            Continue
          </button>
        </section>
      )}

      {step === 1 && (
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-black text-ink">Add travellers</h2>
            <button
              type="button"
              onClick={() => setTravellers((t) => [...t, emptyTraveller()])}
              className="rounded-xl border border-ink px-3 py-2 text-xs font-bold text-ink hover:bg-ink hover:text-white"
            >
              + Add traveller
            </button>
          </div>

          {travellers.map((t, i) => (
            <div key={i} className="rounded-2xl border border-line bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-black text-ink">Traveller {i + 1}</p>
                {travellers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTravellers((list) => list.filter((_, j) => j !== i))}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field
                  label="Full name (as in passport)"
                  value={t.fullName}
                  onChange={(v) => setTravellers((list) => list.map((x, j) => (j === i ? { ...x, fullName: v } : x)))}
                />
                <Field
                  label="Passport number"
                  value={t.passportNumber}
                  placeholder="Z1234567"
                  onChange={(v) =>
                    setTravellers((list) => list.map((x, j) => (j === i ? { ...x, passportNumber: v } : x)))
                  }
                />
                <Field
                  label="Passport expiry"
                  type="date"
                  value={t.passportExpiry}
                  onChange={(v) =>
                    setTravellers((list) => list.map((x, j) => (j === i ? { ...x, passportExpiry: v } : x)))
                  }
                />
                <Field
                  label="Date of birth"
                  type="date"
                  value={t.dob}
                  onChange={(v) => setTravellers((list) => list.map((x, j) => (j === i ? { ...x, dob: v } : x)))}
                />
                <div>
                  <label className="text-xs font-bold text-slate-500">Type</label>
                  <select
                    value={t.type}
                    onChange={(e) =>
                      setTravellers((list) =>
                        list.map((x, j) =>
                          j === i ? { ...x, type: e.target.value as Traveller["type"] } : x,
                        ),
                      )
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-line px-3 text-sm font-semibold outline-none focus:border-electric-600"
                  >
                    <option value="adult">Adult (12+) — full price</option>
                    <option value="child">Child (2–11) — 60% price</option>
                    <option value="infant">Infant (&lt;2) — free</option>
                  </select>
                </div>
              </div>
            </div>
          ))}

          {travellerIssues.length > 0 && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-black text-red-700">Fix before continuing — these would be rejected:</p>
              {travellerIssues.map((iss) => (
                <div key={iss.field} className="mt-2 text-sm text-red-800">
                  <p className="font-bold">{iss.field}</p>
                  <ul className="ml-5 list-disc">
                    {iss.messages.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(0)} className="h-12 rounded-xl border border-line px-6 text-sm font-bold text-slate-600">
              Back
            </button>
            <button
              type="button"
              disabled={travellerIssues.length > 0}
              onClick={() => {
                track("apply_step", { step: "travellers" });
                setStep(2);
              }}
              className="flex h-12 flex-1 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white transition hover:bg-electric-600 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:px-8"
            >
              Continue
            </button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-xl font-black text-ink">Upload documents</h2>
            <p className="mt-1 text-sm text-slate-500">
              Files are checked instantly for type, size and (for photos) dimensions — the same
              checks our documentation team runs by hand.
            </p>
          </div>

          <div className="space-y-3">
            {requiredDocs.map((doc) => {
              const up = uploads[doc.key];
              const ok = up && up.issues.length === 0;
              return (
                <div key={doc.key} className="rounded-2xl border border-line bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-black text-ink">
                        {doc.title}{" "}
                        {ok && <span className="text-emerald-600" aria-label="uploaded">✓</span>}
                      </p>
                      <ul className="mt-1 space-y-0.5 text-xs text-slate-500">
                        {doc.bullets.map((b) => (
                          <li key={b}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                    <label className="shrink-0 cursor-pointer rounded-xl border border-ink px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-ink hover:text-white">
                      {up ? "Replace" : "Choose file"}
                      <input
                        type="file"
                        className="sr-only"
                        accept=".pdf,.jpg,.jpeg,.png,.webp"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) void onUpload(doc.key, f);
                        }}
                      />
                    </label>
                  </div>
                  {up && (
                    <p className="mt-2 break-all text-xs font-semibold text-slate-500">
                      {up.file.name} · {(up.file.size / 1024).toFixed(0)} KB
                    </p>
                  )}
                  {up && up.issues.length > 0 && (
                    <ul className="mt-2 rounded-lg bg-red-50 p-2.5 text-xs font-semibold text-red-700">
                      {up.issues.map((m) => (
                        <li key={m}>⚠ {m}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {(docsMissing.length > 0 || docsRejected.length > 0) && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-800">
              {docsMissing.length > 0 && `${docsMissing.length} document(s) still to upload. `}
              {docsRejected.length > 0 && `${docsRejected.length} failed the checks — re-upload them.`}
            </p>
          )}

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="h-12 rounded-xl border border-line px-6 text-sm font-bold text-slate-600">
              Back
            </button>
            <button
              type="button"
              disabled={!allDocsUploaded}
              onClick={() => {
                track("apply_step", { step: "documents" });
                setStep(3);
              }}
              className="flex h-12 flex-1 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white transition hover:bg-electric-600 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:px-8"
            >
              Continue
            </button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="space-y-5">
          <h2 className="font-display text-xl font-black text-ink">Review & pay</h2>
          <div className="rounded-2xl border border-line bg-white p-5 text-sm">
            <Row k="Destination" v={destinationName} />
            <Row k="Option" v={`${option.name} · ${formatProcessing(option.processingMin, option.processingMax)}`} />
            <Row k="Travel date" v={travelDate} />
            <Row k="Email" v={email} />
            <Row k="Documents" v={`${Object.keys(uploads).length} of ${requiredDocs.length} uploaded`} />
            <div className="border-t border-line pt-3">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Travellers & price
              </p>
              {travellers.map((t, i) => (
                <div key={i} className="flex justify-between py-1">
                  <span>
                    {t.fullName}{" "}
                    <span className="text-xs text-slate-400">({t.type})</span>
                  </span>
                  <span className="font-semibold">
                    {t.type === "adult"
                      ? formatPrice(option.price)
                      : t.type === "child"
                        ? formatPrice(Math.round(option.price * 0.6))
                        : "Free"}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between border-t border-line pt-3 font-display text-lg font-black text-ink">
              <span>Total (all-inclusive)</span>
              <span>{formatPrice(price)}</span>
            </div>
            <p className="mt-1 text-right text-xs text-slate-500">
              government fee + facilitation + taxes included — no surprises at checkout
            </p>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="h-12 rounded-xl border border-line px-6 text-sm font-bold text-slate-600">
              Back
            </button>
            <button
              type="button"
              onClick={() => {
                track("apply_step", { step: "review" });
                setStep(4);
              }}
              className="flex h-12 flex-1 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white transition hover:bg-electric-600 sm:flex-none sm:px-8"
            >
              Continue to payment
            </button>
          </div>
        </section>
      )}

      {step === 4 && (
        <section className="space-y-5">
          <h2 className="font-display text-xl font-black text-ink">Pay {formatPrice(price)}</h2>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Mock payment — no real money moves
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["UPI", "Card", "Net banking"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={submit}
                  disabled={submitting}
                  className="flex h-14 items-center justify-center rounded-xl border-2 border-line bg-white font-bold text-ink transition hover:border-electric-600 hover:text-electric-700 disabled:opacity-50"
                >
                  {submitting ? "Processing…" : m}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              A successful payment confirms we received your payment — it does not mean the
              application is submitted or that a visa will be granted.
            </p>
          </div>
          <button type="button" onClick={() => setStep(3)} className="h-12 rounded-xl border border-line px-6 text-sm font-bold text-slate-600">
            Back to review
          </button>
        </section>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-500">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 h-11 w-full rounded-xl border border-line px-3 text-sm font-semibold text-ink outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
      />
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 py-1">
      <span className="text-slate-500">{k}</span>
      <span className="text-right font-semibold text-ink">{v}</span>
    </div>
  );
}
