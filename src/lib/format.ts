/** All display formatting lives here — data files hold numbers only. */

export function formatPrice(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

export function formatProcessing(min: number, max: number): string {
  if (min === max) return `${min} Business Day${min > 1 ? "s" : ""}`;
  return `${min} to ${max} Business Days`;
}

/** Add N business days (Mon–Fri, ignores public holidays — prototype). */
export function addBusinessDays(from: Date, days: number): Date {
  const d = new Date(from);
  let remaining = days;
  while (remaining > 0) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) remaining--;
  }
  return d;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** The travel-date gate: latest date to apply and still expect the visa in time. */
export function applyByDate(travelDate: Date, processingMax: number, bufferDays = 5): Date {
  // walk backwards: visa ready = applyBy + processingMax + buffer <= travel
  const d = new Date(travelDate);
  let remaining = processingMax + bufferDays;
  while (remaining > 0) {
    d.setDate(d.getDate() - 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) remaining--;
  }
  return d;
}

export function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.ceil(ms / 86_400_000);
}
