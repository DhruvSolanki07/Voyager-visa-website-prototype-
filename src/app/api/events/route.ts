import { NextResponse } from "next/server";
import { track } from "@/lib/store";

export async function POST(req: Request) {
  const { name, meta } = (await req.json().catch(() => ({}))) as {
    name?: string;
    meta?: Record<string, string>;
  };
  if (name) track(name, meta);
  return NextResponse.json({ ok: true });
}
