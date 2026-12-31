import { NextResponse } from "next/server";
import { findByRef, listApplications } from "@/lib/store";
import { bySlug } from "@/data/destinations";

/** POST {ref, email} → summary status, no login needed (mirrors /track). */
export async function POST(req: Request) {
  const { ref, email } = (await req.json().catch(() => ({}))) as {
    ref?: string;
    email?: string;
  };
  if (!ref || !email)
    return NextResponse.json({ error: "Reference and email are required." }, { status: 400 });

  const app = findByRef(ref);
  if (!app || app.email.toLowerCase() !== email.trim().toLowerCase())
    return NextResponse.json(
      { error: "No application matches that reference and email." },
      { status: 404 },
    );

  const dest = bySlug(app.destinationSlug);
  return NextResponse.json({
    ref: app.ref,
    destination: dest?.name ?? app.destinationSlug,
    stage: app.stage,
    updatedAt: app.updatedAt,
    travelDate: app.travelDate,
    travellers: app.travellers.length,
    stageIndex: ["Preparing", "Submitted", "Processing", "Decision", "Done"].indexOf(app.stage),
  });
}

/** GET → applications for the signed-in (cookie) email. */
export async function GET(req: Request) {
  const email = req.headers.get("cookie")?.match(/voy_email=([^;]+)/)?.[1];
  if (!email) return NextResponse.json({ applications: [], email: null });
  return NextResponse.json({ email, applications: listApplications(decodeURIComponent(email)) });
}
