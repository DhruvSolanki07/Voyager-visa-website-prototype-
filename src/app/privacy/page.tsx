import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Voyara collects, uses, shares and protects your personal data, and the choices and rights you have.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-1 text-xs font-semibold text-slate-500">
        Last updated: 19 December 2026 · Effective 20 December 2026
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <h2 className="mt-8 font-display text-xl font-black text-ink">
          1. About This Policy
        </h2>
        <p>
          <strong>Voyara</strong> is a private visa facilitation service operated
          by <strong>Blueharbor Travel Private Limited</strong> (&quot;Voyara&quot;,
          &quot;we&quot;, &quot;us&quot;). This Privacy Policy explains what personal
          data we collect when you use our website and services, why we use it, who
          we share it with, how we protect it, and the choices and rights you have.
          It applies to you and to every person whose application you submit
          through us.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          2. Personal Data We Collect
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Identity and contact details:</strong> name, date and place of
            birth, gender, nationality, marital status, email address, mobile
            number and residential address.
          </li>
          <li>
            <strong>Passport and travel details:</strong> passport number, issue and
            expiry dates, place of issue, previous visas and travel history, travel
            dates, destination, itinerary, flight and accommodation details.
          </li>
          <li>
            <strong>Documents you upload:</strong> passport copies, photographs,
            identity documents, application forms, invitation or employment letters,
            and any other documents the authority of your destination requires.
          </li>
          <li>
            <strong>Financial documents:</strong> where a destination requires them,
            bank statements, salary slips, income tax returns and similar proof of
            funds.
          </li>
          <li>
            <strong>Payment records:</strong> amount, date, status, transaction
            reference and payment method type, and your invoice and refund details.
            You enter your card, UPI or net banking details with our payment
            service provider when you pay. We never ask you to send us card numbers,
            card security codes, UPI PINs or banking passwords, and you should never
            send them to us by email, message or telephone.
          </li>
          <li>
            <strong>Account details:</strong> login email, account settings, and the
            applications linked to your account. We never ask for your account
            password by email, message or telephone.
          </li>
          <li>
            <strong>Communications:</strong> messages, support tickets, emails,
            WhatsApp message records, and notifications we send you or you send us.
          </li>
          <li>
            <strong>Technical and usage data:</strong> IP address, browser and device
            type, pages visited, date and time of access, and security and error logs.
          </li>
          <li>
            <strong>Information about others:</strong> if you apply for another
            person, such as a family member or a child, the details above about that
            person.
          </li>
        </ul>
        <p>
          Some information you give us, such as financial documents and passwords,
          may be treated as sensitive personal data under the Information Technology
          Act, 2000 and its rules. We collect it only with your consent and only
          where it is needed for your application.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          3. Why We Use Your Personal Data
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            To check your eligibility, review your documents, and prepare and submit
            your visa application.
          </li>
          <li>
            To book appointments, and to arrange collection and return of passports
            and documents where your service needs it.
          </li>
          <li>
            To process payments and refunds, issue tax invoices and keep accounting
            records.
          </li>
          <li>
            To send you updates about your application and account by email and,
            where available, by SMS or WhatsApp.
          </li>
          <li>To answer questions, handle complaints and provide support.</li>
          <li>
            To keep our website and your account secure, prevent fraud and misuse,
            and fix technical problems.
          </li>
          <li>
            To meet legal, tax and regulatory obligations and to establish or defend
            legal claims.
          </li>
          <li>
            To understand how our website is used, only if we introduce analytics
            and you agree to it (see our{" "}
            <Link href="/cookie-policy" className="underline">
              Cookie Policy
            </Link>
            ).
          </li>
        </ul>
        <p>
          We do not use your passport, documents or financial information for
          marketing. We send marketing messages only if you have agreed to receive
          them, and you can opt out at any time.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          4. Who We Share It With
        </h2>
        <p>
          We do not sell or rent your personal data. We share only what each
          recipient needs for its role.
        </p>

        <h3 className="mt-6 font-display text-lg font-black text-ink">
          Organisations that act for us
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Authorised visa processing service providers:</strong> to
            prepare, check and submit applications and to manage appointments.
          </li>
          <li>
            <strong>Technology service providers:</strong> to host, store and back up
            our website and data, and to support our applications.
          </li>
          <li>
            <strong>Payment service providers:</strong> to process payments and
            refunds. They are also regulated in their own right and may keep some
            information to meet their own legal obligations.
          </li>
          <li>
            <strong>Communication service providers:</strong> to send emails, SMS and
            other messages.
          </li>
          <li>
            <strong>Courier and logistics providers:</strong> where your service
            involves physical documents.
          </li>
        </ul>
        <p>
          These organisations may use your data only to provide services to us, under
          our instructions and confidentiality obligations.
        </p>

        <h3 className="mt-6 font-display text-lg font-black text-ink">
          Authorities and visa centres
        </h3>
        <p>
          To submit your application, we share your application details and documents
          with the government authorities, embassies and consulates of your
          destination country and, where relevant, authorised visa application
          centres. They decide independently how to use and keep your information
          under their own laws and privacy notices. A visa centre may also collect
          information directly from you, such as fingerprints and photographs.
        </p>

        <h3 className="mt-6 font-display text-lg font-black text-ink">
          Where the law requires
        </h3>
        <p>
          We may disclose personal data where required by law or by a lawful request
          of a court, regulator, law enforcement or other government agency, or where
          needed to prevent fraud or to establish, exercise or defend legal claims.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          5. Transfers Outside India
        </h2>
        <p>
          Your visa application is, by its nature, sent to the authorities of your
          destination country, which is outside India. Some of our technology and
          communication service providers may also process or store data outside
          India. Where this happens, we take reasonable steps to ensure your data
          continues to be protected, and we follow any restrictions on transfers that
          apply under Indian law.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          6. How We Protect Your Data
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Data sent between your browser and our website is encrypted in transit
            using HTTPS (TLS).
          </li>
          <li>
            We allow access to applications and documents only to our staff and to
            the service providers acting for us who need it to provide our services,
            and they must keep it confidential.
          </li>
          <li>
            We require organisations acting for us to protect personal data and keep
            it confidential.
          </li>
        </ul>
        <p>
          No method of transmission or storage is completely secure, so we cannot
          guarantee absolute security. If a personal data breach occurs that affects
          you, we will act promptly to contain it and notify you and the relevant
          authorities where the law requires.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          7. How Long We Keep Your Data
        </h2>
        <p>
          We keep personal data only for as long as it is needed for the purposes
          described in this policy, including to complete your application, to
          provide support, and to meet our legal, tax and accounting obligations, or
          to resolve disputes. After that, we delete it or anonymise it so that it no
          longer identifies you. Authorities and visa centres keep the information
          submitted to them under their own rules. If you would like to know how long
          we expect to keep a particular kind of information about you, write to{" "}
          <a href="mailto:privacy@voyara.com" className="underline">
            privacy@voyara.com
          </a>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          8. Your Choices and Rights
        </h2>
        <p>You can ask us to:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>tell you what personal data we hold about you and how we use it;</li>
          <li>
            correct, complete or update inaccurate or incomplete personal data;
          </li>
          <li>
            delete your account and personal data that we no longer need to keep;
          </li>
          <li>
            withdraw a consent you have given. Withdrawal does not affect anything we
            did before it, and if you withdraw consent needed for an application in
            progress, we may not be able to continue that application; and
          </li>
          <li>stop sending you marketing messages.</li>
        </ul>
        <p>
          To make a request, write to{" "}
          <a href="mailto:privacy@voyara.com" className="underline">
            privacy@voyara.com
          </a>{" "}
          from the email address linked to your account. We may need to confirm your
          identity first. We aim to respond within 30 days. To delete your account,
          you can also follow the steps on our{" "}
          <Link href="/delete-account" className="underline">
            Delete Account
          </Link>{" "}
          page. Where we must keep some information, such as tax records or
          information needed for an open complaint, we will tell you what we keep and
          why.
        </p>
        <p>
          India&apos;s Digital Personal Data Protection Act, 2023 and the Digital
          Personal Data Protection Rules, 2025 are being brought into force in
          phases. We will update this policy, and the way you can exercise your
          rights, as those provisions take effect.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">9. Children</h2>
        <p>
          Accounts may be created only by adults. Applications for a child under 18
          must be made by a parent or lawful guardian, who gives the information and
          consent on the child&apos;s behalf. We use a child&apos;s data only for the
          child&apos;s visa application and do not use it for marketing or tracking.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">10. Cookies</h2>
        <p>
          We use cookies and similar technologies as described in our{" "}
          <Link href="/cookie-policy" className="underline">
            Cookie Policy
          </Link>
          . We use optional cookies only if you agree.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          11. Grievance Officer
        </h2>
        <p>
          If you have a concern about how we handle your personal data, contact our
          Grievance Officer: Ms Priya Nair, Compliance and Operations Cell,{" "}
          <a href="mailto:grievance@voyara.com" className="underline">
            grievance@voyara.com
          </a>
          . We acknowledge complaints within 48 hours and aim to resolve them within
          one month. See our{" "}
          <Link href="/grievance-policy" className="underline">
            Grievance Policy
          </Link>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          12. Changes to This Policy
        </h2>
        <p>
          We may update this policy from time to time. We will show the effective
          date at the top of this page and, for significant changes, tell registered
          users by email. Previous versions of this policy are available on request
          from{" "}
          <a href="mailto:privacy@voyara.com" className="underline">
            privacy@voyara.com
          </a>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          13. Contact Details
        </h2>
        <p>
          <strong>Privacy questions:</strong>{" "}
          <a href="mailto:privacy@voyara.com" className="underline">
            privacy@voyara.com
          </a>
          <br />
          <strong>WhatsApp Support – Messages Only:</strong> +91 97245 24455 (we do
          not offer voice-call support at present)
          <br />
          <strong>Registered office:</strong> Blueharbor Travel Private Limited,
          4th Floor, Harbour View Chambers, Marine Drive, Kochi, Kerala 682031, India
          <br />
          <strong>Operations:</strong> Bengaluru, India
          <br />
          <strong>CIN:</strong> U63040KL2020PTC064213
          <br />
          <strong>Website:</strong>{" "}
          <a href="https://www.voyara.com/" className="underline">
            https://www.voyara.com/
          </a>
        </p>
      </div>
    </div>
  );
}
