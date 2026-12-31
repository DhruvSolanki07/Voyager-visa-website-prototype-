# Voyara — Visa Website Prototype

A full-flow, working prototype of a visa facilitation website for Indian travellers, built with **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4**.

It covers the complete journey: **search → destination → apply → track → account**, with a mocked backend (in-memory store, resets on restart). No real payments, emails, SMS or WhatsApp messages are sent.

## Screenshots

### Home
![Home page](screenshots/home.png)

### Destinations (83 countries)
![Destinations page](screenshots/destinations.png)

### Destination detail (Dubai)
![Destination detail page](screenshots/destination-detail.png)

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start      # http://localhost:3000
```

Requirements: Node.js 20+.

## Demo logins (for Track / Account)

| Reference | Email | Stage |
|---|---|---|
| `VOY-2026-A1B2C3D4` | `demo@voyara.com` | Processing |
| `VOY-2026-K9L8M7N6` | `demo@voyara.com` | Done (visa ready to download) |
| `VOY-2026-Q1R2S3T4` | `demo@voyara.com` | Preparing (1 document rejected) |

Sign-in is a demo cookie session — click **Sign in (demo)** in the header, no password needed.

## Features

### Visitor flow
- **Home** — scenic hero with autocomplete search, destination chips, trust bar, popular destinations, how-it-works, visa lanes, FAQs
- **Destinations listing** — all 83 countries (55 international + 28 Schengen) with instant client-side search + autocomplete dropdown (↑/↓/Enter keyboard navigation, flags, prices, processing times)
- **Destination detail** — per-option pricing, per-purpose document checklists (Tourist/Business/Transit) with sample formats, travel-date gate ("apply by" date or inside-window warning), requirement-change alerts, country notes, FAQs with JSON-LD (Breadcrumb/FAQ/Service), sticky mobile Apply bar, and a **"Cool tourist spots"** engagement section
- **Photos for every destination** — verified Unsplash + Wikimedia Commons landmark photos on cards and detail heroes

### Application flow (mocked)
`/apply/[slug]`: **Option → Travellers → Documents → Review → Mock Pay → Confirmation reference**

Real client-side validation (same checks re-run server-side):
- File type (PDF/JPG/PNG/WebP) and size (≤ 5 MB)
- Photo aspect ratio (~35×45 mm) and minimum resolution
- Indian passport number format, 6-month expiry rule, name matching
- Child (60%) / infant (free) pricing

### Tracking & account
- **Track page** — reference + email lookup, no login; subscribe to stage-change emails
- **Account dashboard** — 5-stage timeline (Preparing → Submitted → Processing → Decision → Done), document statuses with rejection reasons + re-upload, notification inbox (email/SMS/WhatsApp log), downloadable approved visa, demo stage-advance controls
- **Lifecycle notification previews** at `/demo/emails` (7 templates)

### Content pages
How it works · Help centre · Contact · About · Corporate travel · Partners · Blog (3 full posts) · Delete account · and the full legal set: Privacy, Terms, Refunds & Cancellation, Visa Disclaimer, Cookie Policy, Grievance Policy.

### Engineering highlights
- **Warm "sunset editorial" design system** — coral `#f2542d` palette on cream, Fraunces serif display type, hard-shadow cards (not the usual indigo SaaS look)
- Single source of truth: `src/data/destinations.ts` (zod-validated); numbers formatted only at render (`src/lib/format.ts`) — no drift between meta, cards and detail pages
- SEO parity: generated metadata + canonical URLs, JSON-LD, `sitemap.xml`, `robots.txt`, Next 16 cache-components-safe rendering (Suspense-streamed session, no header spinner)
- Analytics `track()` events → `/api/events`; demo session via httpOnly cookie

## Project structure

```
src/
  app/                  pages + API routes
  app/api/              apply · track · applications · session · events · contact
  components/           DestinationCard, SearchFilter, DestinationCombobox,
                        TravelDateGate, PurposeTabs, StickyApplyBar, ...
  data/
    destinations.ts     all 83 destinations (zod schema) — single source of truth
    images.ts           per-destination photo map (Unsplash + Wikimedia Commons)
    spots.ts            "cool tourist spots" content per destination
  lib/                  mock store, types, validation, formatting, analytics
public/hero-voyara.jpg  homepage hero photo
screenshots/            README screenshots
```

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.5.3 (App Router, Turbopack) |
| UI | React 19.3.1, Tailwind CSS 4.3.3 |
| Language | TypeScript 5 |
| Validation | zod 4 |
| Fonts | Geist (sans) + Fraunces (display serif) |
| Backend | Mocked in-memory store (`src/lib/store.ts`) — resets on restart |

## Out of scope (deliberate)

Real payments · real email/SMS/WhatsApp sending · real auth · persistence across restarts · i18n · mobile app · automated government-portal submission.

## Licence / credits

Prototype for demonstration. Destination photos via Unsplash and Wikimedia Commons (CC-licensed, hotlinked thumbnails); flags via flagcdn.com. Company details (Blueharbor Travel Private Limited, CIN, addresses) are fictional demo data.
