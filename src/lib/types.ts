import type { z } from "zod";
import type { destinationSchema } from "@/data/destinations";

export type Destination = z.infer<typeof destinationSchema>;

export type Region = "international" | "schengen";

export type VisaOption = {
  id: string;
  name: string;
  stay: string;
  entries: string;
  processingMin: number; // business days
  processingMax: number;
  price: number; // INR, all-inclusive
};

export type Traveller = {
  fullName: string;
  passportNumber: string;
  passportExpiry: string; // YYYY-MM-DD
  dob: string;
  type: "adult" | "child" | "infant";
};

export type DocStatus = "pending" | "uploaded" | "rejected" | "approved";

export type UploadedDoc = {
  key: string; // photograph | passport | accommodation | flight | form | financial | cover
  fileName: string;
  status: DocStatus;
  issue?: string;
};

export const STAGES = [
  "Preparing",
  "Submitted",
  "Processing",
  "Decision",
  "Done",
] as const;
export type Stage = (typeof STAGES)[number];

export type Notification = {
  id: string;
  channel: "email" | "sms" | "whatsapp";
  title: string;
  body: string;
  at: string; // ISO
};

export type Application = {
  ref: string; // VOY-2026-XXXXXXXX
  email: string;
  destinationSlug: string;
  optionId: string;
  travelDate: string;
  travellers: Traveller[];
  documents: UploadedDoc[];
  stage: Stage;
  price: number;
  createdAt: string;
  updatedAt: string;
  events: { stage: Stage; at: string }[];
  notifications: Notification[];
  visaFile?: string; // name of approved visa download (mock)
};

export type AnalyticsEvent = {
  name: string;
  at: string;
  meta?: Record<string, string>;
};

export type LifecycleEmail =
  | "welcome"
  | "payment"
  | "doc_rejected"
  | "submitted"
  | "decision"
  | "expiry_reminder"
  | "winback";
