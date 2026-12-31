import { z } from "zod";

/**
 * Single source of truth for every destination surface:
 * listing, detail page, footer, meta description, JSON-LD and pricing
 * are all rendered from this file. Numbers stay numbers — formatting
 * happens only at render time, so "1 to 1 Business Days" style drift
 * cannot occur.
 */

const faqSchema = z.object({ q: z.string(), a: z.string() });

export const destinationSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  flag: z.string().length(2),
  region: z.enum(["international", "schengen"]),
  visaType: z.string().min(2), // e-Visa | ETA | PAR | Visa | Sticker | Arrival Card (TDAC)
  mode: z.enum(["online", "guided"]),
  processingMin: z.number().int().positive(),
  processingMax: z.number().int().positive(),
  priceFrom: z.number().int().positive(),
  notes: z.array(z.string()).min(1),
  faqs: z.array(faqSchema).min(1),
});

export type DestinationInput = z.input<typeof destinationSchema>;
export type Destination = z.infer<typeof destinationSchema>;

type Row = [
  slug: string,
  name: string,
  flag: string,
  visaType: string,
  mode: "online" | "guided",
  min: number,
  max: number,
  price: number,
];

// [slug, name, flag(ISO), visaType, mode, minDays, maxDays, priceFrom]
const INTERNATIONAL: Row[] = [
  ["dubai", "Dubai", "ae", "e-Visa", "online", 4, 5, 3449],
  ["sri-lanka", "Sri Lanka", "lk", "ETA", "online", 1, 2, 249],
  ["uae", "UAE", "ae", "e-Visa", "online", 5, 6, 7799],
  ["canada", "Canada", "ca", "Visa", "guided", 95, 100, 17999],
  ["egypt", "Egypt", "eg", "e-Visa", "online", 7, 9, 4099],
  ["usa", "USA", "us", "Visa", "guided", 50, 60, 2999],
  ["united-kingdom", "United Kingdom", "gb", "Visa", "guided", 25, 30, 13049],
  ["singapore", "Singapore", "sg", "e-Visa", "online", 10, 12, 4799],
  ["turkey", "Turkey", "tr", "e-Visa", "online", 15, 18, 6299],
  ["australia", "Australia", "au", "e-Visa", "online", 30, 35, 1699],
  ["new-zealand", "New Zealand", "nz", "e-Visa", "online", 20, 30, 27999],
  ["thailand", "Thailand", "th", "Arrival Card (TDAC)", "online", 1, 2, 249],
  ["hong-kong", "Hong Kong", "hk", "PAR", "online", 1, 1, 349],
  ["bangladesh", "Bangladesh", "bd", "Visa", "guided", 10, 15, 3799],
  ["malaysia", "Malaysia", "my", "e-Visa", "online", 1, 2, 249],
  ["vietnam", "Vietnam", "vn", "e-Visa", "online", 4, 5, 3199],
  ["cambodia", "Cambodia", "kh", "e-Visa", "online", 5, 6, 3999],
  ["indonesia", "Indonesia", "id", "e-Visa", "online", 1, 1, 1599],
  ["japan", "Japan", "jp", "Visa", "guided", 18, 20, 3899],
  ["south-korea", "South Korea", "kr", "Visa", "guided", 15, 20, 7799],
  ["philippines", "Philippines", "ph", "e-Visa", "online", 14, 15, 7499],
  ["south-africa", "South Africa", "za", "e-Visa", "online", 8, 10, 719],
  ["russia", "Russia", "ru", "e-Visa", "online", 5, 6, 7999],
  ["azerbaijan", "Azerbaijan", "az", "e-Visa", "online", 5, 6, 3799],
  ["uzbekistan", "Uzbekistan", "uz", "e-Visa", "online", 6, 7, 2999],
  ["kenya", "Kenya", "ke", "e-Visa", "online", 5, 7, 9799],
  ["kuwait", "Kuwait", "kw", "e-Visa", "online", 3, 4, 1699],
  ["china", "China", "cn", "Visa", "guided", 25, 30, 2999],
  ["tanzania", "Tanzania", "tz", "e-Visa", "online", 32, 35, 6799],
  ["zambia", "Zambia", "zm", "e-Visa", "online", 8, 10, 6499],
  ["laos", "Laos", "la", "e-Visa", "online", 8, 9, 6299],
  ["oman", "Oman", "om", "e-Visa", "online", 3, 4, 2999],
  ["bahrain", "Bahrain", "bh", "e-Visa", "online", 5, 6, 3469],
  ["brazil", "Brazil", "br", "e-Visa", "online", 14, 15, 723],
  ["tajikistan", "Tajikistan", "tj", "e-Visa", "online", 15, 20, 6399],
  ["taiwan", "Taiwan", "tw", "ETA", "online", 1, 2, 899],
  ["ireland", "Ireland", "ie", "Visa", "guided", 25, 45, 13499],
  ["israel", "Israel", "il", "e-Visa", "online", 11, 12, 4149],
  ["mexico", "Mexico", "mx", "Sticker", "guided", 10, 12, 7899],
  ["georgia", "Georgia", "ge", "e-Visa", "online", 9, 10, 4999],
  ["armenia", "Armenia", "am", "e-Visa", "online", 7, 8, 1849],
  ["myanmar", "Myanmar", "mm", "e-Visa", "online", 4, 5, 7199],
  ["morocco", "Morocco", "ma", "e-Visa", "online", 3, 4, 10499],
  ["benin", "Benin", "bj", "e-Visa", "online", 2, 3, 6799],
  ["qatar", "Qatar", "qa", "e-Visa", "online", 1, 2, 2249],
  ["ethiopia", "Ethiopia", "et", "e-Visa", "online", 3, 4, 7999],
  ["nigeria", "Nigeria", "ng", "e-Visa", "online", 5, 6, 49899],
  ["zimbabwe", "Zimbabwe", "zw", "e-Visa", "online", 2, 3, 4299],
  ["jordan", "Jordan", "jo", "e-Visa", "online", 2, 3, 7399],
  ["bhutan", "Bhutan", "bt", "e-Visa", "online", 4, 5, 20499],
  ["uganda", "Uganda", "ug", "e-Visa", "online", 7, 8, 5149],
  ["papua-new-guinea", "Papua New Guinea", "pg", "e-Visa", "online", 15, 20, 5699],
  ["antigua-and-barbuda", "Antigua and Barbuda", "ag", "e-Visa", "online", 4, 6, 10999],
  ["cameroon", "Cameroon", "cm", "e-Visa", "online", 3, 4, 19499],
  ["ghana", "Ghana", "gh", "e-Visa", "online", 4, 5, 28949],
];

const SCHENGEN: Row[] = [
  ["finland", "Finland", "fi", "Visa", "guided", 20, 25, 5599],
  ["france", "France", "fr", "Visa", "guided", 20, 25, 5549],
  ["switzerland", "Switzerland", "ch", "Visa", "guided", 20, 25, 6399],
  ["netherlands", "Netherlands", "nl", "Visa", "guided", 20, 25, 6999],
  ["spain", "Spain", "es", "Visa", "guided", 20, 25, 5099],
  ["poland", "Poland", "pl", "Visa", "guided", 20, 25, 4349],
  ["belgium", "Belgium", "be", "Visa", "guided", 20, 25, 6149],
  ["germany", "Germany", "de", "Visa", "guided", 20, 25, 5499],
  ["czech-republic", "Czech Republic", "cz", "Visa", "guided", 20, 25, 5499],
  ["estonia", "Estonia", "ee", "Visa", "guided", 20, 25, 5699],
  ["denmark", "Denmark", "dk", "Visa", "guided", 20, 25, 16949],
  ["greece", "Greece", "gr", "Visa", "guided", 20, 25, 2999],
  ["hungary", "Hungary", "hu", "Visa", "guided", 20, 25, 5849],
  ["sweden", "Sweden", "se", "Visa", "guided", 20, 25, 5499],
  ["slovenia", "Slovenia", "si", "Visa", "guided", 20, 25, 6099],
  ["slovakia", "Slovakia", "sk", "Visa", "guided", 20, 25, 4349],
  ["iceland", "Iceland", "is", "Visa", "guided", 20, 25, 6499],
  ["portugal", "Portugal", "pt", "Visa", "guided", 20, 25, 6799],
  ["norway", "Norway", "no", "Visa", "guided", 20, 25, 15299],
  ["latvia", "Latvia", "lv", "Visa", "guided", 15, 20, 6249],
  ["luxembourg", "Luxembourg", "lu", "Visa", "guided", 20, 25, 5699],
  ["malta", "Malta", "mt", "Visa", "guided", 20, 25, 6199],
  ["italy", "Italy", "it", "Visa", "guided", 20, 25, 3949],
  ["austria", "Austria", "at", "Visa", "guided", 20, 25, 5749],
  ["croatia", "Croatia", "hr", "Visa", "guided", 20, 25, 5849],
  ["lithuania", "Lithuania", "lt", "Visa", "guided", 20, 25, 5599],
  ["bulgaria", "Bulgaria", "bg", "Sticker", "guided", 20, 25, 5849],
  ["liechtenstein", "Liechtenstein", "li", "Visa", "guided", 20, 25, 6399],
];

const GENERIC_NOTES = (name: string, mode: "online" | "guided") => [
  `All Indian passport holders need a valid ${name} visa to enter ${name}.`,
  "Your passport must be valid for at least 6 months from the date of entry.",
  "Each applicant must have all the mandatory documents listed for their purpose.",
  "Our visa experts or the concerned authority may ask for additional documents at any time. Your cooperation in furnishing them is essential for a positive outcome.",
  "Processing time is indicative and prices are subject to fluctuation.",
  mode === "guided"
    ? "Appointment availability and authority processing times are controlled by the consulate and cannot be guaranteed."
    : "Apply only through official channels — Voyara never asks for your OTP, CVV or banking passwords.",
  "The decision to grant or refuse a visa is the sole prerogative of the government of the country.",
];

const GENERIC_FAQS = (name: string, mode: "online" | "guided") => [
  {
    q: `Do Indians need a visa for ${name}?`,
    a: `Yes. Indian passport holders need a visa to travel to ${name}. The exact requirement depends on your purpose and length of stay — check the checklist on this page before you apply.`,
  },
  {
    q: `If my ${name} visa application is refused, do I get a refund?`,
    a: "Government and embassy fees are non-refundable once submitted. Where a specific refund promise was shown to you before payment, that promise applies. See our Refunds & Cancellation policy for the full rules.",
  },
  {
    q: `How long does a ${name} visa take?`,
    a:
      mode === "guided"
        ? "Guided applications typically take 20–25 business days end to end, but the authority's decision time is an estimate, not a guarantee. Apply early and keep a travel-planning buffer."
        : "Most online applications are decided within a few business days. Processing times are estimates based on current authority guidance and can change without notice.",
  },
  {
    q: "Can I apply for another visa while this one is in progress?",
    a: "Yes, unless your passport needs to be submitted physically for this application. For fully online options there is no restriction on applying elsewhere at the same time.",
  },
];

const DUBAI_NOTES = [
  "All Indian passport holders require a valid visa to enter Dubai.",
  "Each applicant must have all the mandatory documents mentioned in the document requirements section.",
  "In addition, our visa experts or the concerned authority may require you to furnish additional documents to process your visa. Your cooperation in furnishing such documents is essential for a positive outcome.",
  "Processing time is indicative and prices are subject to fluctuation.",
  "Entry and exit port should be Dubai airport for a transit visa.",
  "Apply only through official channels — Voyara never asks for your OTP, CVV or banking passwords.",
  "The decision to grant or refuse a visa is the sole prerogative of the government of the country.",
];

const DUBAI_FAQS = [
  {
    q: "Is travel insurance mandatory for a Dubai visa?",
    a: "Travel insurance is not a visa requirement for a Dubai e-visa, but it is strongly recommended for every trip. Check your airline's requirements before you fly.",
  },
  {
    q: "Can I apply for another visa while my UAE/Dubai visa is in progress?",
    a: "Yes. The Dubai e-visa is fully online with no physical document submission, so you can apply for another visa at the same time.",
  },
  {
    q: "How can I get a UAE/Dubai visa easily?",
    a: "The Dubai e-visa needs only a passport photograph and a passport valid for 6 months. Upload both, pay the all-inclusive price, and we handle the rest.",
  },
  {
    q: "I have an unused UAE/Dubai visa — do I need to cancel it?",
    a: "If you plan to re-apply while an old visa is still active, cancel it first — an active previous visa is a common reason for refusal. Cancellation charges may apply.",
  },
  {
    q: "If my Dubai visa application is rejected, will I get a refund?",
    a: "Government fees are non-refundable on refusal. Where a specific refund promise was shown to you before payment, that promise applies to your application. See our Refunds & Cancellation policy.",
  },
  {
    q: "Do Indians need a visa for UAE/Dubai?",
    a: "Yes. Indian passport holders need a visa to enter the UAE/Dubai. Choose the option that matches your purpose and length of stay.",
  },
  {
    q: "Is the OK to Board fee included in the visa application fee?",
    a: "No. OK to Board is charged separately by the airline you are travelling with, when your airline requires it.",
  },
  {
    q: "What is OK to Board (OKTB)? Do I require one?",
    a: "OK to Board is a visa verification step mandated by some airlines, typically where your passport carries an ECR stamp. Check with your airline after your visa is approved.",
  },
];

function build(row: Row, region: "international" | "schengen"): DestinationInput {
  const [slug, name, flag, visaType, mode, min, max, price] = row;
  if (slug === "dubai") {
    return {
      slug, name, flag, region, visaType, mode,
      processingMin: min, processingMax: max, priceFrom: price,
      notes: DUBAI_NOTES, faqs: DUBAI_FAQS,
    };
  }
  return {
    slug, name, flag, region, visaType, mode,
    processingMin: min, processingMax: max, priceFrom: price,
    notes: GENERIC_NOTES(name, mode),
    faqs: GENERIC_FAQS(name, mode),
  };
}

const parsed = z.array(destinationSchema).parse([
  ...INTERNATIONAL.map((r) => build(r, "international")),
  ...SCHENGEN.map((r) => build(r, "schengen")),
]);

export const DESTINATIONS: Destination[] = parsed;

export const bySlug = (slug: string): Destination | undefined =>
  DESTINATIONS.find((d) => d.slug === slug);

export const isOnline = (d: Destination) => d.mode === "online";

/** Purpose tabs shown on a destination's document checklist. */
export function purposesFor(d: Destination): string[] {
  return d.mode === "online"
    ? ["TOURIST", "TRANSIT", "BUSINESS"]
    : ["TOURIST", "BUSINESS"];
}

/** Document checklist keys for a purpose — drives the per-purpose tabs. */
export function documentsFor(d: Destination, purpose: string) {
  const common = [
    {
      key: "photograph",
      title: "Photograph",
      bullets: [
        "Colour scan of a recent passport-sized photograph.",
        "Plain white background, face clearly visible, no spectacles.",
        "Dimensions: 45 mm height × 35 mm width.",
      ],
      sample: `https://www.govisax.com/partner-media/sample/photograph/${d.name.replace(/ /g, "%20")}.jpg`,
    },
    {
      key: "passport",
      title: "Passport",
      bullets: [
        "Colour copies of the front and last page of your passport.",
        "Passport must be valid for at least 6 months from the date of entry to " + d.name + ".",
        "At least two blank pages for a " + d.visaType + ".",
      ],
      sample: "https://www.govisax.com/partner-media/sample/passport/PASSPORT_FRONT.jpg",
    },
  ];
  if (d.mode === "guided") {
    common.push(
      {
        key: "form",
        title: "Application form",
        bullets: [
          "Completed application form signed where required.",
          "Answers must match your passport exactly — we check this before submission.",
        ],
        sample: "",
      },
      {
        key: "financial",
        title: "Income proof",
        bullets: [
          "Bank statements for the last 6 months with bank stamp.",
          "ITR or Form 16 for the last financial year.",
        ],
        sample: "",
      },
      {
        key: "cover",
        title:
          purpose === "BUSINESS" ? "Invitation & employer letter" : "Cover letter & itinerary",
        bullets:
          purpose === "BUSINESS"
            ? [
                "Invitation letter from the host company abroad.",
                "Leave letter / NOC from your employer in India.",
              ]
            : [
                "One-page cover letter: who you are, why you travel, who pays, when you return.",
                "Flight reservations and hotel bookings for the full stay.",
              ],
        sample: "",
      },
    );
  } else if (purpose === "TRANSIT") {
    common.push(
      {
        key: "flight",
        title: "Flight tickets",
        bullets: ["Arrival and departure flight tickets for the full itinerary."],
        sample: "",
      },
      {
        key: "destinationVisa",
        title: "Visa of final destination",
        bullets: ["A copy of the visa for the country you are travelling to."],
        sample: "",
      },
    );
  } else {
    common.push({
      key: "accommodation",
      title: "Accommodation",
      bullets: ["Hotel booking voucher or a host's invitation covering your stay."],
      sample: "",
    });
  }
  return common;
}

/** Two purchasable options per destination: Standard + faster Express. */
export function optionsFor(d: Destination) {
  const standard: VisaOptionLike = {
    id: "standard",
    name: "Standard",
    stay: d.visaType === "Arrival Card (TDAC)" ? "As per itinerary" : "30 days",
    entries: "Single entry",
    processingMin: d.processingMin,
    processingMax: d.processingMax,
    price: d.priceFrom,
  };
  const expressDays = Math.max(1, Math.round(d.processingMin * 0.6));
  const express: VisaOptionLike = {
    id: "express",
    name: "Express",
    stay: standard.stay,
    entries: "Multiple entry",
    processingMin: expressDays,
    processingMax: Math.max(expressDays, d.processingMin - 1 || expressDays),
    price: Math.round((d.priceFrom * 1.35) / 10) * 10 - 1,
  };
  return [standard, express];
}

type VisaOptionLike = {
  id: string;
  name: string;
  stay: string;
  entries: string;
  processingMin: number;
  processingMax: number;
  price: number;
};
