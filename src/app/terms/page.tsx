import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of Voyara and the services you buy from us.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Terms of service
      </h1>
      <p className="mt-1 text-xs font-semibold text-slate-500">
        Last updated: 19 December 2026 · Effective 20 December 2026
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          These Terms apply to services paid for on or after the effective date
          shown at the top of this page. Each application paid for before that date
          continues to be governed by the Terms of Service, Refund and Cancellation
          Policy and other policies shown to you when you paid for it.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          1. About Voyara and These Terms
        </h2>
        <p>
          <strong>Voyara</strong> (www.voyara.com) is operated by{" "}
          <strong>Blueharbor Travel Private Limited</strong>, a company
          incorporated in India (CIN U63040KL2020PTC064213), with its registered
          office at 4th Floor, Harbour View Chambers, Marine Drive, Kochi, Kerala 682031, India. In these Terms, &quot;Voyara&quot;,
          &quot;we&quot;, &quot;us&quot; and &quot;our&quot; mean Blueharbor Travel
          Private Limited. &quot;You&quot; means the person using our website
          or services, including when applying for someone else.
        </p>
        <p>
          By creating an account, submitting an application or paying for a service,
          you agree to these Terms. Please also read our{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          ,{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>
          ,{" "}
          <Link href="/visa-disclaimer" className="underline">
            Visa Disclaimer
          </Link>
          ,{" "}
          <Link href="/cookie-policy" className="underline">
            Cookie Policy
          </Link>{" "}
          and{" "}
          <Link href="/grievance-policy" className="underline">
            Grievance Policy
          </Link>
          , which form part of these Terms.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          2. What Voyara Is and Is Not
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Voyara is a <strong>private visa facilitation service</strong>. We are{" "}
            <strong>not</strong> a government body, embassy, consulate or visa
            application centre, and we are not affiliated with or endorsed by any of
            them.
          </li>
          <li>
            We help you apply for a visa: we give guidance on requirements, review
            your documents, prepare and submit your application, help with
            appointments where needed, and keep you informed about its status.
          </li>
          <li>
            Some steps are carried out by authorised visa processing service
            providers, technology service providers, payment service providers and
            authorised visa application centres acting with us. Voyara remains
            responsible to you for the services you buy from us.
          </li>
          <li>
            You may be able to apply directly to the authority yourself, sometimes at
            a lower cost. Our charges are for our facilitation service.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          3. Who Can Use Voyara
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            You must be at least 18 years old and able to enter into a binding
            contract under Indian law to create an account or pay for a service.
          </li>
          <li>
            Our services are currently available for holders of Indian passports
            only, unless a destination page states otherwise.
          </li>
          <li>
            You must keep your account details confidential. You are responsible for
            activity on your account unless it results from a security failure on
            our side. Tell us immediately at{" "}
            <a href="mailto:support@voyara.com" className="underline">
              support@voyara.com
            </a>{" "}
            if you think your account has been misused.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          4. Applying for Others, Groups and Minors
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            If you apply for another person, you confirm that you have their
            permission to share their personal information and documents with us, and
            that you will share our{" "}
            <Link href="/privacy" className="underline">
              Privacy Policy
            </Link>{" "}
            with them.
          </li>
          <li>
            For a child under 18, the application must be made by a parent or lawful
            guardian, who must provide any consent or documents the authority
            requires, such as consent from both parents.
          </li>
          <li>
            In a group or family booking, each applicant is a separate application. A
            decision on one applicant does not decide another, and each
            applicant&apos;s cancellation or refund request is considered separately.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          5. Accuracy and Authenticity of Information
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            You must give complete, accurate and truthful information and only
            genuine documents. You are responsible for the content of your
            application.
          </li>
          <li>
            We review documents for completeness and format against the requirements
            we publish. We do not verify the truth of your documents and cannot
            correct false information.
          </li>
          <li>
            Giving false or forged documents can lead to refusal, a ban from travel
            to the destination, and legal action by the authorities. We may refuse or
            stop an application if we have reasonable grounds to believe a document
            is not genuine, and we may be required by law to report it.
          </li>
          <li>
            Please check your application carefully before you confirm it. Errors
            caused by information you gave are your responsibility.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          6. Prices, Taxes and Payment
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            The price of your service, including applicable taxes, is shown to you
            before you pay. If you have any question about what the price includes,
            please ask us before you pay.
          </li>
          <li>
            If any fee must be paid by you directly to an authority or visa centre,
            for example at a biometrics appointment, please ask us before you pay and
            we will tell you what we know about it.
          </li>
          <li>Authority fees are set by the authorities and can change without notice.</li>
          <li>
            Payments are processed by our payment service providers. Tax invoices
            are issued in accordance with applicable GST law.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          7. When Your Application Starts
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            A successful payment confirms that we have received your payment. It
            does <strong>not</strong> mean that processing has started, that your
            application has been submitted or that a visa has been granted.
          </li>
          <li>You can ask us at any time which stage your application has reached.</li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          8. Cancellations and Refunds
        </h2>
        <p>
          Cancellations and refunds are governed by our{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          9. Visa Decisions
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Whether a visa is granted, the type of visa, its validity, the number of
            entries and the length of stay are decided solely by the authorities of
            the destination country.
          </li>
          <li>
            Voyara does not and cannot guarantee that a visa will be granted. A visa
            does not guarantee entry: the final decision is made by immigration
            officers at the border.
          </li>
          <li>
            A refusal does not by itself entitle you to a refund. What happens on
            refusal is explained in the{" "}
            <Link href="/refund-cancellation" className="underline">
              Refund and Cancellation Policy
            </Link>
            .
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          10. Processing Times and Travel Planning
        </h2>
        <p>
          There are three different time periods, and only the first is under our
          control:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Our preparation time:</strong> the time we take, after we have
            your payment and complete documents, to prepare and submit your
            application. Where we show this time for a service, we aim to meet it. If
            we fail to meet it because of our own fault, tell us: you can raise it as
            a complaint under our{" "}
            <Link href="/grievance-policy" className="underline">
              Grievance Policy
            </Link>
            , and your rights under law are not affected.
          </li>
          <li>
            <strong>The authority&apos;s processing time:</strong> the time the
            authority takes to decide after submission. Times shown on our website
            are <strong>estimates</strong> based on information from the authorities
            and recent experience. They are not guaranteed. Authorities can take
            longer, especially in busy periods or when they carry out additional
            checks.
          </li>
          <li>
            <strong>A travel-planning buffer:</strong> extra time we recommend you
            allow before you travel. It is guidance only, not a promised duration.
            Our{" "}
            <Link href="/visa-disclaimer" className="underline">
              Visa Disclaimer
            </Link>{" "}
            explains the buffer we suggest for different types of visa.
          </li>
        </ul>
        <p>
          Please apply well before you travel and do not buy non-refundable tickets
          or accommodation until your visa is granted.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          11. Additional Documents, Appointments, Interviews and Biometrics
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            An authority may ask for more documents or information, an interview, or
            biometrics (fingerprints and photographs) at any stage. We will tell you
            promptly. Delays in responding may delay or end your application.
          </li>
          <li>
            Where an appointment is needed, the dates available depend on the
            authority or visa application centre. We cannot guarantee a particular
            date.
          </li>
          <li>
            You must attend appointments, interviews and biometrics in person when
            required, with the original documents requested.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          12. Passports and Original Documents
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Where a service requires your physical passport or original documents,
            please ask us before you pay and we will explain how they will be
            collected, submitted and returned.
          </li>
          <li>
            We take reasonable care of documents in our possession or in the
            possession of service providers acting for us, and we are responsible for
            loss or damage caused while they are in that possession. We are not
            responsible for documents held by an authority, embassy, consulate or visa
            centre.
          </li>
          <li>
            Please check that your passport meets the validity and blank-page
            requirements of the destination before you apply.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          13. Application Status
        </h2>
        <p>
          You can follow your application in your account and by asking us at any
          time. Status updates depend on information from the authorities and may not
          be immediate. The authority&apos;s own decision letter or visa is the only
          official confirmation of a decision.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          14. Technical Interruptions and Duplicate Transactions
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            We work to keep the website available but cannot guarantee that it will
            be uninterrupted. If a technical problem on our side affects your
            application, tell us and we will work with you to resolve it.
          </li>
          <li>
            If a payment is taken twice, or money leaves your account but the payment
            fails, contact us with the payment details and we will help you resolve it
            with our payment service provider. See also our{" "}
            <Link href="/refund-cancellation" className="underline">
              Refund and Cancellation Policy
            </Link>
            .
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          15. Events Outside Our Control
        </h2>
        <p>
          We are not responsible for delays or failures caused by events outside our
          reasonable control, such as natural disasters, epidemics, war, civil
          unrest, strikes, government action, suspension of visa services by an
          authority, or failure of public networks. If such an event prevents us from
          providing a service you paid for, we will tell you and offer to continue
          when possible or refund in line with the{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          16. Acceptable Use and Account Misuse
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            You must not use Voyara for any unlawful purpose, submit false or
            misleading information, access another person&apos;s account or data,
            interfere with the website&apos;s security, or use automated tools to
            collect data from it.
          </li>
          <li>
            We may suspend or close an account that is being misused, after telling
            you why unless the law or a security risk prevents this. Applications
            already paid for are then handled under the{" "}
            <Link href="/refund-cancellation" className="underline">
              Refund and Cancellation Policy
            </Link>
            .
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          17. Intellectual Property
        </h2>
        <p>
          The Voyara name, logo, website content, guides and templates belong to us
          or are used with permission. You may use them for your own personal visa
          application. You may not copy, sell or republish them without our written
          permission. You keep ownership of the documents you upload, and you allow
          us to use them only to provide our services, as described in our{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          18. Our Responsibility to You
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            We will provide our services with reasonable care and skill. We are
            responsible for loss or damage you suffer that is a foreseeable result of
            our failure to do so, or of our breach of these Terms.
          </li>
          <li>
            We are not responsible for: decisions, delays, fees or errors of
            authorities, embassies, consulates or visa centres; losses caused by
            information or documents you provided; travel bookings made before a visa
            was granted; or losses that were not foreseeable.
          </li>
          <li>
            Nothing in these Terms excludes or limits our responsibility where the
            law does not allow it, including for deficiency in service, unfair trade
            practice, fraud or negligence, and nothing in these Terms affects your
            rights under the Consumer Protection Act, 2019.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">19. Complaints</h2>
        <p>
          If something goes wrong, please contact{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          first. If you are not satisfied, you can escalate to our Grievance Officer
          at{" "}
          <a href="mailto:grievance@voyara.com" className="underline">
            grievance@voyara.com
          </a>
          . Our{" "}
          <Link href="/grievance-policy" className="underline">
            Grievance Policy
          </Link>{" "}
          sets out the process and timelines.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          20. Governing Law and Disputes
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>These Terms are governed by the laws of India.</li>
          <li>
            We will try to resolve any dispute with you through our complaints process
            first, but you do not have to use it before using the options below.
          </li>
          <li>
            You may contact the National Consumer Helpline (1915 or{" "}
            <a
              href="https://consumerhelpline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              consumerhelpline.gov.in
            </a>
            ), file a complaint before the consumer commission that has jurisdiction
            under the Consumer Protection Act, 2019, including the commission where
            you live or work, or use any other grievance or regulatory remedy
            available to you by law.
          </li>
          <li>
            Nothing in these Terms requires you to use arbitration, and nothing in
            them limits your choice of a consumer commission or other forum that the
            law allows you to use.
          </li>
          <li>
            Subject to your rights above, and where the law permits, the courts at
            Kochi, Kerala have jurisdiction over other disputes.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          21. Changes to These Terms
        </h2>
        <p>
          We may update these Terms when our services or the law change. We will show
          the effective date at the top of this page and, for significant changes,
          tell registered users by email. Changes never apply to applications already
          paid for: those remain governed by the terms shown to you when you paid.
          Previous versions of these Terms are available on request from{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          22. Contact Details
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Customer support:</strong>{" "}
            <a href="mailto:support@voyara.com" className="underline">
              support@voyara.com
            </a>
          </li>
          <li>
            <strong>WhatsApp Support – Messages Only:</strong> +91 97245 24455 (we
            do not offer voice-call support at present)
          </li>
          <li>
            <strong>General information:</strong>{" "}
            <a href="mailto:info@voyara.com" className="underline">
              info@voyara.com
            </a>
          </li>
          <li>
            <strong>Payments, invoices and refunds:</strong>{" "}
            <a href="mailto:billing@voyara.com" className="underline">
              billing@voyara.com
            </a>
          </li>
          <li>
            <strong>Privacy:</strong>{" "}
            <a href="mailto:privacy@voyara.com" className="underline">
              privacy@voyara.com
            </a>
          </li>
          <li>
            <strong>Grievance Officer:</strong> Ms Priya Nair, Compliance and
            Operations Cell,{" "}
            <a href="mailto:grievance@voyara.com" className="underline">
              grievance@voyara.com
            </a>
          </li>
        </ul>
        <p>
          <strong>Registered office:</strong> Blueharbor Travel Private Limited,
          4th Floor, Harbour View Chambers, Marine Drive, Kochi, Kerala 682031, India.
          <br />
          <strong>Operations:</strong> Bengaluru, India
          <br />
          <strong>CIN:</strong> U63040KL2020PTC064213
          <br />
          <strong>Website:</strong>{" "}
          <a href="https://www.voyara.com/" className="underline">
            https://www.voyara.com/
          </a>
          <br />
          <strong>Support hours:</strong> Monday to Saturday, 9:30 AM to 6:30 PM IST,
          except public holidays. Messages received outside support hours are
          answered on the next day on which support is open. Refund time limits are
          counted in business days, as stated in our{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>
          , not in support hours.
        </p>
      </div>
    </div>
  );
}
