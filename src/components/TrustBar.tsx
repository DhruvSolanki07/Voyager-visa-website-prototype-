const TESTIMONIALS = [
  {
    name: "Priya M.",
    city: "Mumbai",
    text: "Applied for Dubai on Sunday night, visa in my account Wednesday. The document checklist caught my photo size before the embassy could.",
    trip: "Dubai e-Visa",
  },
  {
    name: "Rahul & family",
    city: "Bengaluru",
    text: "Four Schengen applications, one dashboard, every stage visible. Our France visas arrived in 19 days.",
    trip: "France Schengen ×4",
  },
  {
    name: "Sneha K.",
    city: "Delhi",
    text: "My bank statement was rejected with a plain-English reason and a re-upload link. Fixed it in ten minutes. No support call needed.",
    trip: "Thailand TDAC",
  },
];

/**
 * Social proof block — the live site has none.
 * Numbers are labelled sample data until real figures exist.
 */
export function TrustBar() {
  return (
    <section aria-label="Why travellers trust Voyara" className="border-b-2 border-ink/10 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["4.8 / 5", "average rating"],
            ["12,400+", "travellers served"],
            ["83", "destinations"],
            ["96%", "documents accepted first time"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-xl border border-line bg-white p-4 text-center">
              <p className="font-display text-2xl font-black tracking-tight text-ink">{n}</p>
              <p className="mt-1 text-xs font-medium text-slate-500">{l}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center">
          <span className="sample-badge">Sample data — prototype</span>
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-line bg-white p-5">
              <div aria-hidden="true" className="mb-2 text-sm tracking-widest text-amber-500">
                ★★★★★
              </div>
              <blockquote className="text-sm leading-relaxed text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-3 text-xs font-bold text-ink">
                {t.name} · {t.city}
                <span className="block font-normal text-slate-500">{t.trip}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
