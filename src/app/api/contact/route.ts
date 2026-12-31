import { NextResponse } from "next/server";

/** Contact form sink — prototype only, nothing is stored or sent. */
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const name = String(form?.get("name") ?? "");
  const email = String(form?.get("email") ?? "");
  if (!name || !email)
    return NextResponse.redirect(new URL("/contact?sent=0", req.url), 303);
  return NextResponse.redirect(new URL("/contact?sent=1", req.url), 303);
}
