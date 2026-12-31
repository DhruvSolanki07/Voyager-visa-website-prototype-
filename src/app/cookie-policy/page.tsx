import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Which cookies Voyara uses, how analytics choices work, and how to change your cookie preferences.",
};

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Cookie policy
      </h1>
      <p className="mt-1 text-xs font-semibold text-slate-500">
        Last updated: 19 December 2026 · Effective 20 December 2026
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <h2 className="mt-8 font-display text-xl font-black text-ink">
          1. What Cookies Are
        </h2>
        <p>
          Cookies are small text files that a website stores on your device. Similar
          technologies, such as local storage in your browser, work in the same way.
          In this policy, &quot;cookies&quot; includes these technologies.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          2. Cookies We Use Now
        </h2>

        <h3 className="mt-6 font-display text-lg font-black text-ink">
          Strictly necessary
        </h3>
        <p>We use cookies that are needed for the website to work. They are used to:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>keep you signed in and keep your session secure; and</li>
          <li>protect forms and accounts against misuse.</li>
        </ul>
        <p>
          If you would like a list of the cookies our website currently sets, with
          their purpose and how long they last, email{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          and we will send it to you.
        </p>

        <h3 className="mt-6 font-display text-lg font-black text-ink">
          Services you use through our website
        </h3>
        <p>
          When you make a payment, the payment page is provided by our payment
          service provider, which may set its own cookies to process the payment
          securely and prevent fraud. Some content and security features on our
          website may be loaded from technology service providers, which receive your
          IP address and browser details in order to deliver them. These providers
          handle that information under their own privacy policies.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          3. Cookie Preferences, Analytics and Advertising
        </h2>
        <p>
          When you first visit our website, a <strong>Cookie preferences</strong>{" "}
          banner asks whether you accept analytics. You can choose{" "}
          <strong>Accept analytics</strong> or <strong>Decline</strong>. Your choice
          is stored in your browser&apos;s local storage on your device.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Analytics:</strong> nothing is tracked until you choose. At
            present no analytics service is active on our website, so no analytics
            cookies are set even if you accept. Before we activate any analytics
            service, we will update this policy, and analytics will run only for
            visitors who have accepted.
          </li>
          <li>
            <strong>What analytics would never include:</strong> we would not send
            your name, email address, phone number, passport details, application or
            payment references, or any documents to an analytics service.
          </li>
          <li>
            <strong>Advertising:</strong> we do not use advertising or cross-site
            tracking cookies.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          4. Your Choices
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            You can change your choice at any time by clearing this website&apos;s
            stored data in your browser settings; the banner will then ask you again.
            You can also email{" "}
            <a href="mailto:support@voyara.com" className="underline">
              support@voyara.com
            </a>{" "}
            with any question about your choice.
          </li>
          <li>
            You can block or delete cookies in your browser settings. If you block
            strictly necessary cookies, signing in and applying may not work.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          5. Changes to This Policy
        </h2>
        <p>
          We will update this policy before we start using any new type of cookie,
          and show the effective date at the top of this page. Previous versions of
          this policy are available on request from{" "}
          <a href="mailto:privacy@voyara.com" className="underline">
            privacy@voyara.com
          </a>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">6. Contact</h2>
        <p>
          For questions about this Cookie Policy or your privacy choices, contact{" "}
          <a href="mailto:privacy@voyara.com" className="underline">
            privacy@voyara.com
          </a>
          . See also our{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
