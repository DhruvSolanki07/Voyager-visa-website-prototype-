"use client";

/** Fire-and-forget analytics → mock event store (visible at /account/analytics). */
export function track(name: string, meta?: Record<string, string>): void {
  try {
    fetch("/api/events", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, meta }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* analytics must never break the page */
  }
}
