import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Visa Disclaimer",
  description:
    "Voyara is a private facilitation service — visa decisions, processing times and requirements rest with the authorities.",
};

export default function VisaDisclaimerPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Visa disclaimer
      </h1>
      <p className="mt-1 text-xs font-semibold text-slate-500">
        Last updated: 19 December 2026 · Effective 20 December 2026
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <h2 className="mt-8 font-display text-xl font-black text-ink">
          1. Voyara Is a Private Service
        </h2>
        <p>
          <strong>Voyara</strong>, operated by Blueharbor Travel Private Limited,
          is a private visa facilitation service. We are{" "}
          <strong>not a government body, embassy, consulate or visa application centre</strong>
          , and we are not affiliated with, authorised by or endorsed by any of them.
          You may be able to apply directly to the relevant authority yourself. Our
          charges are for our facilitation service.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          2. Visa Decisions
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Only the authorities of the destination country can grant, refuse or
            delay a visa, and decide its type, validity, number of entries and
            length of stay.
          </li>
          <li>Voyara does not guarantee that any visa will be granted.</li>
          <li>
            A visa does not guarantee entry. Immigration officers at the border make
            the final decision.
          </li>
          <li>
            A refusal does not by itself entitle you to a refund. Our{" "}
            <Link href="/refund-cancellation" className="underline">
              Refund and Cancellation Policy
            </Link>{" "}
            explains what is refunded in each case.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          3. Processing Times
        </h2>
        <p>
          There are three different time periods, and only the first is under our
          control:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Our preparation time:</strong> the time we take, after we have
            your payment and complete documents, to prepare and submit your
            application.
          </li>
          <li>
            <strong>The authority&apos;s processing time:</strong> the time the
            authority takes to decide after submission. Processing times on our
            website are estimates based on information published by the authorities
            and on recent experience. They are not guaranteed. Authorities can take
            longer, for example in busy periods, on public holidays, or when they
            carry out additional checks or ask for more documents. Where we show an
            estimated date, it is a guide only.
          </li>
          <li>
            <strong>A travel-planning buffer:</strong> extra time we recommend you
            allow before you travel, explained below.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          4. Plan Your Travel With a Buffer
        </h2>
        <p>
          We strongly recommend that you apply early and allow extra time beyond our
          preparation time and the authority&apos;s estimated processing time. As a
          general guide, we suggest allowing at least:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>ordinary eVisas:</strong> 3 to 5 extra business days;
          </li>
          <li>
            <strong>eVisas that need more documents or checks</strong>, such as
            business or long-stay eVisas: 5 to 7 extra business days; and
          </li>
          <li>
            <strong>
              visas that need an appointment, biometrics or a passport submission
            </strong>{" "}
            at an embassy, consulate or visa centre: 7 to 15 extra business days,
            plus the time until the first available appointment.
          </li>
        </ul>
        <p>
          In this section, business days means Monday to Friday, excluding public
          holidays and bank holidays in India. During busy travel seasons, and
          around public holidays in India or in the destination country, you should
          allow more time. If you are unsure how much time to allow for your
          destination, ask us before you book your travel.
        </p>
        <p>
          This buffer is guidance to help you plan. It is not a promise that your
          visa will be ready within that time. Please{" "}
          <strong>
            do not buy non-refundable tickets or accommodation until your visa has
            been granted
          </strong>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          5. Requirements Can Change
        </h2>
        <p>
          Visa rules, fees and document requirements are set by the authorities and
          can change without notice. We work to keep our information up to date, but
          the authority&apos;s official requirements always take priority. Where a
          requirement changes after you apply, we will tell you what is needed.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          6. Your Information and Documents
        </h2>
        <p>
          You are responsible for making sure that the information and documents you
          provide are true, complete and genuine. Incorrect or false information can
          lead to refusal or other consequences imposed by the authorities.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          7. Our Responsibility
        </h2>
        <p>
          This disclaimer explains what is outside our control. It does not reduce
          our responsibility for our own services. Voyara remains responsible for
          providing its services with reasonable care, as set out in our{" "}
          <Link href="/terms" className="underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>
          , and nothing in this disclaimer affects your rights under consumer
          protection law.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">8. Contact</h2>
        <p>
          For questions about this disclaimer or your application, contact{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          or send a WhatsApp message to +91 97245 24455 (WhatsApp Support – Messages
          Only; we do not offer voice-call support at present). Contacting us does
          not affect any visa decision.
        </p>
      </div>
    </div>
  );
}
