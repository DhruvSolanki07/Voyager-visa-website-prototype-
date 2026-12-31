"use client";

import { useState } from "react";
import { addBusinessDays, applyByDate, daysBetween, formatDate } from "@/lib/format";
import { track } from "@/lib/analytics";

/**
 * The travel-date gate the live site promises on its How-it-works page
 * but never implements: pick a date, know immediately whether you are
 * inside the minimum processing window.
 */
export function TravelDateGate({
  processingMin,
  processingMax,
  destinationName,
}: {
  processingMin: number;
  processingMax: number;
  destinationName: string;
}) {
  const [date, setDate] = useState("");
  const today = new Date();

  let verdict: React.ReactNode = (
    <p className="text-sm text-slate-500">
      We check your travel date against the minimum processing window on the spot.
    </p>
  );

  if (date) {
    const travel = new Date(date);
    if (!Number.isNaN(travel.getTime())) {
      const applyBy = applyByDate(travel, processingMax);
      const earliest = addBusinessDays(today, processingMin);
      const daysLeft = daysBetween(today, applyBy);

      if (travel < today) {
        verdict = <p className="text-sm font-semibold text-red-600">That date is in the past — pick your departure date.</p>;
      } else if (daysLeft < 0) {
        track("travel_date_gate", { verdict: "too_late" });
        verdict = (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <p className="font-bold">⚠️ Your travel date is inside the minimum processing window.</p>
            <p className="mt-1">
              A {destinationName} visa needs about {processingMin}–{processingMax} business days plus a
              planning buffer. Earliest realistic decision: <strong>{formatDate(earliest)}</strong>. Do
              not book non-refundable tickets yet — talk to us on WhatsApp first.
            </p>
          </div>
        );
      } else {
        verdict = (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
            <p className="font-bold">✓ Apply by {formatDate(applyBy)} to receive your visa before you fly.</p>
            <p className="mt-1">
              That is {processingMax} business days of processing plus a 5-day travel buffer. You have{" "}
              {daysLeft} calendar days of slack.
            </p>
          </div>
        );
      }
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <label htmlFor="travel-date" className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
        When do you fly?
      </label>
      <input
        id="travel-date"
        type="date"
        value={date}
        min={today.toISOString().slice(0, 10)}
        onChange={(e) => setDate(e.target.value)}
        className="mt-2 h-11 w-full rounded-xl border border-line px-3 text-sm font-semibold text-ink outline-none focus:border-electric-600 focus:ring-4 focus:ring-electric-100"
      />
      <div className="mt-3">{verdict}</div>
    </div>
  );
}
