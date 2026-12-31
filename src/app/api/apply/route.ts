import { NextResponse } from "next/server";
import { z } from "zod";
import { createApplication } from "@/lib/store";
import { bySlug, optionsFor } from "@/data/destinations";

const bodySchema = z.object({
  email: z.string().email(),
  destinationSlug: z.string(),
  optionId: z.string(),
  travelDate: z.string().min(4),
  travellers: z
    .array(
      z.object({
        fullName: z.string().min(2),
        passportNumber: z.string().min(4),
        passportExpiry: z.string().min(4),
        dob: z.string().min(4),
        type: z.enum(["adult", "child", "infant"]),
      }),
    )
    .min(1),
  documents: z.array(
    z.object({
      key: z.string(),
      fileName: z.string(),
      status: z.enum(["pending", "uploaded", "rejected", "approved"]),
      issue: z.string().optional(),
    }),
  ),
});

export async function POST(req: Request) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success)
    return NextResponse.json({ error: "Invalid application payload." }, { status: 400 });

  const dest = bySlug(parsed.data.destinationSlug);
  const option = dest && optionsFor(dest).find((o) => o.id === parsed.data.optionId);
  if (!dest || !option)
    return NextResponse.json({ error: "Unknown destination or option." }, { status: 404 });

  // price = option price per adult, children at 60%, infants free
  const price = parsed.data.travellers.reduce(
    (sum, t) => sum + (t.type === "adult" ? option.price : t.type === "child" ? Math.round(option.price * 0.6) : 0),
    0,
  );

  const app = createApplication({
    email: parsed.data.email,
    destinationSlug: dest.slug,
    optionId: option.id,
    travelDate: parsed.data.travelDate,
    travellers: parsed.data.travellers,
    documents: parsed.data.documents,
    price,
  });

  const res = NextResponse.json({ ref: app.ref, price: app.price });
  res.cookies.set("voy_email", app.email, { path: "/", httpOnly: true, sameSite: "lax" });
  return res;
}
