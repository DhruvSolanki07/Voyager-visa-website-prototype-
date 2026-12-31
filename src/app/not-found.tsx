import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-6xl font-black text-ink">404</p>
      <h1 className="mt-3 font-display text-2xl font-black text-ink">Page not found</h1>
      <p className="mt-2 text-sm text-slate-500">
        The destination or page you asked for does not exist. Try the destination list — 83
        countries, all with live pricing.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="flex h-12 items-center rounded-xl border border-ink px-6 text-sm font-bold text-ink hover:bg-ink hover:text-white"
        >
          Home
        </Link>
        <Link
          href="/visas"
          className="flex h-12 items-center rounded-xl bg-ink px-6 text-sm font-bold text-white hover:bg-electric-600"
        >
          All destinations
        </Link>
      </div>
    </div>
  );
}
