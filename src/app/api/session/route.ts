import { NextResponse } from "next/server";
import { subscribeAlert } from "@/lib/store";

/** Sets the demo session cookie. Accepts JSON or a plain HTML form post. */
export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  let email: string | undefined;
  let slug: string | undefined;

  if (contentType.includes("application/json")) {
    const body = (await req.json().catch(() => ({}))) as { email?: string; slug?: string };
    email = body.email;
    slug = body.slug;
  } else {
    const form = await req.formData().catch(() => null);
    email = typeof form?.get("email") === "string" ? String(form.get("email")) : undefined;
    slug = typeof form?.get("slug") === "string" ? String(form.get("slug")) : undefined;
  }

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });

  if (slug) subscribeAlert(email, slug);

  if (contentType.includes("application/json")) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set("voy_email", email, { path: "/", httpOnly: true, sameSite: "lax" });
    return res;
  }

  const res = NextResponse.redirect(new URL(slug ? `/visas/${slug}` : "/account", req.url), 303);
  res.cookies.set("voy_email", email, { path: "/", httpOnly: true, sameSite: "lax" });
  return res;
}
