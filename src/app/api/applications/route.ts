import { NextResponse } from "next/server";
import { advanceStage, findByRef, setDocumentStatus } from "@/lib/store";
import type { Stage } from "@/lib/types";

const STAGES: Stage[] = ["Preparing", "Submitted", "Processing", "Decision", "Done"];

/** POST {ref, stage} → advance a seeded/demo application (demo control). */
export async function POST(req: Request) {
  const { ref, stage, action, key, issue } = (await req.json().catch(() => ({}))) as {
    ref?: string;
    stage?: Stage;
    action?: "approve_doc";
    key?: string;
    issue?: string;
  };
  if (!ref) return NextResponse.json({ error: "ref required" }, { status: 400 });

  if (action === "approve_doc" && key) {
    const app = setDocumentStatus(ref, key, "approved");
    if (!app) return NextResponse.json({ error: "not found" }, { status: 404 });
    return NextResponse.json({ ok: true, application: app });
  }

  if (!stage || !STAGES.includes(stage))
    return NextResponse.json({ error: "stage must be one of " + STAGES.join(", ") }, { status: 400 });

  const app = advanceStage(ref, stage);
  if (!app) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ ok: true, application: app });
}
