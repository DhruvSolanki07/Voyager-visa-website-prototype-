"use client";

import { useRouter } from "next/navigation";
import { track } from "@/lib/analytics";

/** Mock sign-in: sets the demo session cookie, no password needed. */
export function SignInButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        track("signin_demo");
        await fetch("/api/session", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: "demo@voyara.com" }),
        });
        router.refresh();
      }}
      className="hidden h-10 rounded-lg bg-ink px-4 text-sm font-bold text-white transition hover:bg-electric-600 sm:block"
    >
      Sign in (demo)
    </button>
  );
}
