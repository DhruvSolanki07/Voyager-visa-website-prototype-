import type { AnalyticsEvent, Application, Notification, Stage } from "./types";
import { STAGES } from "./types";
import { bySlug, optionsFor } from "@/data/destinations";

/**
 * In-memory mock backend. Reset on server restart (prototype only).
 * Seeded with three applications so Track and Account have data on day one.
 */

type DB = {
  applications: Application[];
  events: AnalyticsEvent[];
  alertSubscriptions: { email: string; slug: string; at: string }[];
};

const iso = (offsetDays = 0, hour = 10) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  d.setHours(hour, 15, 0, 0);
  return d.toISOString();
};

function seed(): Application[] {
  const dubai = bySlug("dubai")!;
  const thailand = bySlug("thailand")!;
  const france = bySlug("france")!;
  const dubaiOpt = optionsFor(dubai)[0];
  const thaiOpt = optionsFor(thailand)[0];
  const frOpt = optionsFor(france)[0];

  const n = (
    channel: Notification["channel"],
    title: string,
    body: string,
    at: string,
  ): Notification => ({ id: Math.random().toString(36).slice(2), channel, title, body, at });

  return [
    {
      ref: "VOY-2026-A1B2C3D4",
      email: "demo@voyara.com",
      destinationSlug: "dubai",
      optionId: "standard",
      travelDate: new Date(Date.now() + 21 * 86400000).toISOString().slice(0, 10),
      travellers: [
        { fullName: "Aarav Sharma", passportNumber: "Z1234567", passportExpiry: "2031-04-12", dob: "1990-06-02", type: "adult" },
      ],
      documents: [
        { key: "photograph", fileName: "photo-aarav.jpg", status: "approved" },
        { key: "passport", fileName: "passport-aarav.pdf", status: "approved" },
        { key: "accommodation", fileName: "hotel-dubai.pdf", status: "uploaded" },
      ],
      stage: "Processing",
      price: dubaiOpt.price,
      createdAt: iso(-4),
      updatedAt: iso(-1),
      events: [
        { stage: "Preparing", at: iso(-4) },
        { stage: "Submitted", at: iso(-3) },
        { stage: "Processing", at: iso(-1) },
      ],
      notifications: [
        n("email", "Payment received — ₹3,449", "We have your payment for the Dubai e-visa. Your document checklist is now open in your account.", iso(-4, 11)),
        n("whatsapp", "Documents approved", "All 3 documents passed our documentation team's review. Submitting to the processing network now.", iso(-3, 16)),
        n("email", "Application submitted", "Your Dubai visa application VOY-2026-A1B2C3D4 has been submitted. Typical decision: 4–5 business days.", iso(-3, 17)),
      ],
    },
    {
      ref: "VOY-2026-K9L8M7N6",
      email: "demo@voyara.com",
      destinationSlug: "thailand",
      optionId: "standard",
      travelDate: new Date(Date.now() + 9 * 86400000).toISOString().slice(0, 10),
      travellers: [
        { fullName: "Aarav Sharma", passportNumber: "Z1234567", passportExpiry: "2031-04-12", dob: "1990-06-02", type: "adult" },
        { fullName: "Diya Sharma", passportNumber: "Z7654321", passportExpiry: "2030-11-30", dob: "2016-09-14", type: "child" },
      ],
      documents: [
        { key: "photograph", fileName: "photo-thailand.jpg", status: "approved" },
        { key: "passport", fileName: "passport-thailand.pdf", status: "approved" },
      ],
      stage: "Done",
      price: thaiOpt.price * 2,
      createdAt: iso(-14),
      updatedAt: iso(-10),
      events: [
        { stage: "Preparing", at: iso(-14) },
        { stage: "Submitted", at: iso(-13) },
        { stage: "Processing", at: iso(-12) },
        { stage: "Decision", at: iso(-11) },
        { stage: "Done", at: iso(-10) },
      ],
      notifications: [
        n("email", "Payment received", "Your Thailand arrival card applications are confirmed.", iso(-14, 12)),
        n("sms", "Visa approved", "Thailand TDAC approved for 2 travellers. Download from your account.", iso(-11, 14)),
        n("whatsapp", "Visa ready to download", "Your e-visa PDFs are in your Voyara account. Valid until your travel date.", iso(-11, 14)),
      ],
      visaFile: "thailand-tdac-2travellers.pdf",
    },
    {
      ref: "VOY-2026-Q1R2S3T4",
      email: "demo@voyara.com",
      destinationSlug: "france",
      optionId: "standard",
      travelDate: new Date(Date.now() + 45 * 86400000).toISOString().slice(0, 10),
      travellers: [
        { fullName: "Aarav Sharma", passportNumber: "Z1234567", passportExpiry: "2031-04-12", dob: "1990-06-02", type: "adult" },
      ],
      documents: [
        { key: "photograph", fileName: "photo-france.jpg", status: "approved" },
        { key: "passport", fileName: "passport-france.pdf", status: "approved" },
        { key: "financial", fileName: "bank-statement.pdf", status: "rejected", issue: "Statement is 7 months old — upload the last 6 months with bank stamp." },
        { key: "cover", fileName: "cover-letter.pdf", status: "uploaded" },
      ],
      stage: "Preparing",
      price: frOpt.price,
      createdAt: iso(-1),
      updatedAt: iso(0, 9),
      events: [{ stage: "Preparing", at: iso(-1) }],
      notifications: [
        n("email", "Payment received", "Your France Schengen application has started. 4 documents requested.", iso(-1, 13)),
        n("email", "Action needed: 1 document rejected", "Your bank statement does not meet the checklist. Re-upload to continue — your place in the queue is held.", iso(0, 9)),
      ],
    },
  ];
}

function getDb(): DB {
  const g = globalThis as typeof globalThis & { __voyDb?: DB };
  if (!g.__voyDb) {
    g.__voyDb = { applications: seed(), events: [], alertSubscriptions: [] };
  }
  return g.__voyDb;
}

export function listApplications(email?: string): Application[] {
  const apps = getDb().applications;
  return email ? apps.filter((a) => a.email === email) : apps;
}

export function findByRef(ref: string): Application | undefined {
  return getDb().applications.find((a) => a.ref.toUpperCase() === ref.trim().toUpperCase());
}

export function createApplication(input: {
  email: string;
  destinationSlug: string;
  optionId: string;
  travelDate: string;
  travellers: Application["travellers"];
  documents: Application["documents"];
  price: number;
}): Application {
  const db = getDb();
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let body = "";
  for (let i = 0; i < 8; i++) body += alphabet[Math.floor(Math.random() * alphabet.length)];
  const now = new Date().toISOString();
  const app: Application = {
    ref: `VOY-2026-${body}`,
    email: input.email,
    destinationSlug: input.destinationSlug,
    optionId: input.optionId,
    travelDate: input.travelDate,
    travellers: input.travellers,
    documents: input.documents,
    stage: "Preparing",
    price: input.price,
    createdAt: now,
    updatedAt: now,
    events: [{ stage: "Preparing", at: now }],
    notifications: [],
  };
  db.applications.unshift(app);
  notify(app, "email", "Payment received", `Payment of ₹${input.price.toLocaleString("en-IN")} received for your ${input.destinationSlug} application ${app.ref}. Upload your documents to continue.`);
  track("application_start", { destination: input.destinationSlug, option: input.optionId });
  return app;
}

export function advanceStage(ref: string, stage: Stage): Application | undefined {
  const app = findByRef(ref);
  if (!app) return undefined;
  if (STAGES.indexOf(stage) <= STAGES.indexOf(app.stage)) return app;
  app.stage = stage;
  app.updatedAt = new Date().toISOString();
  app.events.push({ stage, at: app.updatedAt });
  const dest = bySlug(app.destinationSlug);
  const messages: Record<Stage, [string, string]> = {
    Preparing: ["Application started", `We are preparing your ${dest?.name ?? ""} application. Add your documents to keep things moving.`],
    Submitted: ["Application submitted", `${app.ref} has been submitted through our processing network. Track every stage in your account.`],
    Processing: ["With the authority", `The authority is processing ${app.ref}. Typical time: ${dest?.processingMin}–${dest?.processingMax} business days. This is an estimate, not a guarantee.`],
    Decision: ["Decision received", `A decision has been received on ${app.ref}. Open your account to download it.`],
    Done: ["Visa delivered", `Your approved visa for ${dest?.name ?? ""} is ready to download from your account.`],
  };
  const [title, body] = messages[stage];
  notify(app, "email", title, body);
  if (stage === "Decision" || stage === "Done") {
    notify(app, "whatsapp", title, body);
    app.visaFile = `${app.destinationSlug}-visa-${app.ref.toLowerCase()}.pdf`;
  }
  if (stage === "Submitted") notify(app, "sms", title, body);
  return app;
}

export function notify(
  app: Application,
  channel: Notification["channel"],
  title: string,
  body: string,
): void {
  app.notifications.unshift({
    id: Math.random().toString(36).slice(2),
    channel,
    title,
    body,
    at: new Date().toISOString(),
  });
  app.updatedAt = new Date().toISOString();
}

export function setDocumentStatus(
  ref: string,
  key: string,
  status: "uploaded" | "rejected" | "approved",
  issue?: string,
): Application | undefined {
  const app = findByRef(ref);
  if (!app) return undefined;
  const doc = app.documents.find((d) => d.key === key);
  if (doc) {
    doc.status = status;
    doc.issue = issue;
  }
  app.updatedAt = new Date().toISOString();
  if (status === "rejected") {
    notify(app, "email", "Action needed: 1 document rejected", issue ?? "Please re-upload this document to continue.");
  }
  return app;
}

export function track(name: string, meta?: Record<string, string>): void {
  getDb().events.push({ name, at: new Date().toISOString(), meta });
}

export function listEvents(): AnalyticsEvent[] {
  return getDb().events;
}

export function subscribeAlert(email: string, slug: string): void {
  getDb().alertSubscriptions.push({ email, slug, at: new Date().toISOString() });
}
