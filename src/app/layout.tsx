import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import "./globals.css";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SignInButton } from "@/components/SignInButton";
import { SessionSlot } from "@/components/SessionSlot";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Voyara — Online Visa Services for Indian Travellers",
    template: "%s | Voyara",
  },
  description:
    "Apply online for tourist, business and transit visas. Clear requirements, all-inclusive pricing and live tracking — handled by people who do this every day.",
};

const NAV = [
  { href: "/visas", label: "Destinations" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/corporate-travel", label: "Corporate" },
  { href: "/track", label: "Track application" },
  { href: "/help", label: "Help" },
];

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link absolute -left-9999 top-0 z-[100] bg-white p-2 focus:left-2">
          Skip to main content
        </a>

        <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/95 backdrop-blur">
          <div className="mx-auto flex h-14 min-w-0 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-3 sm:px-6">
            <Link href="/" className="flex min-w-0 max-w-[50%] shrink items-center gap-2" aria-label="Voyara home">
              <span className="flex h-9 w-9 rotate-3 items-center justify-center rounded-full bg-electric-600 font-display text-lg font-black text-white shadow-[3px_3px_0_0_var(--color-ink)]">V</span>
              <span className="truncate font-display text-2xl font-black tracking-tight text-ink">Voyara</span>
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="text-sm font-medium text-slate-600 hover:text-ink">
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              {/* Session state streams in — definite state, no spinner. */}
              <Suspense fallback={<SignInButton />}>
                <SessionSlot />
              </Suspense>
              <MobileMenu />
            </div>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
          {children}
        </main>

        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

function MobileMenu() {
  return (
    <details className="relative md:hidden">
      <summary
        aria-label="Open menu"
        className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-line bg-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </summary>
      <nav
        aria-label="Site menu"
        className="absolute right-0 top-12 w-[min(20rem,86vw)] rounded-xl border border-line bg-white p-2 shadow-2xl"
      >
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className="block min-h-11 rounded-lg px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            {n.label}
          </Link>
        ))}
        <Link href="/account" className="block min-h-11 rounded-lg px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">
          My account
        </Link>
      </nav>
    </details>
  );
}

function Footer() {
  const cols: { title: string; links: { href: string; label: string }[] }[] = [
    {
      title: "Visas",
      links: [
        { href: "/tourist-visa", label: "Tourist visas" },
        { href: "/business-visa", label: "Business visas" },
        { href: "/transit-visa", label: "Transit visas" },
        { href: "/group-visa", label: "Group applications" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About Voyara" },
        { href: "/corporate-travel", label: "Corporate travel" },
        { href: "/partners", label: "Partner with us" },
        { href: "/blog", label: "Blog" },
        { href: "/contact", label: "Contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { href: "/help", label: "Help centre" },
        { href: "/track", label: "Track application" },
        { href: "/how-it-works", label: "How it works" },
        { href: "/demo/emails", label: "Notification previews" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy policy" },
        { href: "/terms", label: "Terms of service" },
        { href: "/refund-cancellation", label: "Refunds & cancellation" },
        { href: "/visa-disclaimer", label: "Visa disclaimer" },
        { href: "/cookie-policy", label: "Cookie policy" },
        { href: "/grievance-policy", label: "Grievance policy" },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t-4 border-electric-600 bg-ink text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
        <div className="space-y-4">
          <p className="text-lg font-black text-white">Voyara</p>
          <p className="text-sm leading-relaxed text-slate-400">
            Online visa facilitation for travellers from India. A venture of BLUEHARBOR TRAVEL
            PRIVATE LIMITED, India.
          </p>
          <p className="text-sm text-slate-400">
            Support:{" "}
            <a href="mailto:support@voyara.com" className="font-semibold text-white underline underline-offset-2">
              support@voyara.com
            </a>
            <br />
            WhatsApp (messages only):{" "}
            <a href="https://wa.me/919724524455" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-2">
              +91 97245 24455
            </a>
            <br />
            Mon–Sat, 9:30 AM – 6:30 PM IST
          </p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-slate-400">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-300 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-xs leading-relaxed text-slate-400 sm:px-6">
          <p>
            Voyara is a private visa facilitation service. We are not an embassy, consulate or
            government agency, and we do not guarantee visa approval. Grant or refusal of any visa is
            at the sole discretion of the relevant authorities. Requirements and fees can change
            without notice — always verify critical details with official sources before travel.
          </p>
          <p>© 2026 BLUEHARBOR TRAVEL PRIVATE LIMITED. All rights reserved. · Prototype build</p>
        </div>
      </div>
    </footer>
  );
}
