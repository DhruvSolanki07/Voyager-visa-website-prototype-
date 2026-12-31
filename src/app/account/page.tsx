import type { Metadata } from "next";
import { cookies } from "next/headers";
import { listApplications } from "@/lib/store";
import { bySlug } from "@/data/destinations";
import { AccountClient } from "./AccountClient";

export const metadata: Metadata = { title: "My account" };

// Per-user session data — this route must render per request, never prerender.
export const instant = false;

export default async function AccountPage() {
  const email = (await cookies()).get("voy_email")?.value;
  if (!email) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-black text-ink">Your account</h1>
        <p className="mt-3 text-sm text-slate-500">
          Sign in to see your applications, documents and notifications. This prototype uses a demo
          account — no password needed.
        </p>
        <form action="/api/session" method="POST" className="mt-6">
          <input type="hidden" name="email" value="demo@voyara.com" />
          <button
            type="submit"
            className="h-12 rounded-xl bg-ink px-8 text-sm font-bold text-white hover:bg-electric-600"
          >
            Sign in as demo@voyara.com
          </button>
        </form>
        <p className="mt-4 text-xs text-slate-400">
          Demo session — no password, no real account is created.
        </p>
      </div>
    );
  }

  const applications = listApplications(decodeURIComponent(email)).map((a) => ({
    ...a,
    destinationName: bySlug(a.destinationSlug)?.name ?? a.destinationSlug,
  }));
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink">My account</h1>
          <p className="mt-1 text-sm text-slate-500">
            {decodeURIComponent(email)} · {applications.length} application
            {applications.length === 1 ? "" : "s"}
          </p>
        </div>
        <a
          href="https://wa.me/919724524455"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-line px-4 py-2.5 text-sm font-bold text-ink hover:bg-slate-50"
        >
          Message support
        </a>
      </div>

      <AccountClient applications={JSON.parse(JSON.stringify(applications))} />
    </div>
  );
}
