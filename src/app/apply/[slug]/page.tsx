import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bySlug, documentsFor, optionsFor, purposesFor } from "@/data/destinations";
import { ApplyWizard } from "./ApplyWizard";

export const metadata: Metadata = { title: "Apply" };

// Reads ?option= and renders a per-request wizard — never prerender.
export const instant = false;

export default async function ApplyPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ option?: string }>;
}) {
  const { slug } = await params;
  const { option } = await searchParams;
  const d = bySlug(slug);
  if (!d) notFound();

  const options = optionsFor(d);
  const preselected = options.find((o) => o.id === option)?.id ?? options[0].id;
  const purpose = purposesFor(d)[0];

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
        {d.name} · {d.visaType}
      </p>
      <h1 className="mt-1 font-display text-3xl font-black tracking-tight text-ink">
        Start your application
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {d.mode === "online"
          ? "Fully online — you never surrender your passport."
          : "Guided application — we prepare, book and submit on your behalf."}
      </p>
      <ApplyWizard
        slug={d.slug}
        destinationName={d.name}
        options={options}
        preselected={preselected}
        requiredDocs={documentsFor(d, purpose)}
      />
    </div>
  );
}
