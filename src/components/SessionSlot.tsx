import { cookies } from "next/headers";
import Link from "next/link";
import { SignInButton } from "./SignInButton";

/**
 * Reads the session cookie behind a Suspense boundary so the rest of the
 * layout prerenders as a static shell (Next 16 cacheComponents rule).
 */
export async function SessionSlot() {
  const email = (await cookies()).get("voy_email")?.value;
  if (!email) return <SignInButton />;
  return (
    <Link
      href="/account"
      className="hidden h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm font-semibold text-ink hover:bg-slate-50 sm:flex"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-electric-600 text-[10px] font-bold text-white">
        {decodeURIComponent(email).slice(0, 1).toUpperCase()}
      </span>
      Account
    </Link>
  );
}
