import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Grievance Policy",
  description:
    "How to raise a complaint with Voyara, our acknowledgement and resolution timelines, and how to contact our Grievance Officer.",
};

export default function GrievancePolicyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
        Grievance policy
      </h1>
      <p className="mt-1 text-xs font-semibold text-slate-500">
        Last updated: 19 December 2026 · Effective 20 December 2026
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          This page contains two policies:{" "}
          <strong>Part A: Grievance Redressal Policy</strong> (sections 1 to 8),
          which explains how to raise a complaint and how we handle it, and{" "}
          <strong>Part B: Customer Care Policy</strong> (sections B1 to B12), which
          explains how to contact us, our support hours and our response times.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">1. Purpose</h2>
        <p>
          This policy explains how you can raise a complaint with{" "}
          <strong>Voyara</strong>, operated by Blueharbor Travel Private Limited,
          how we handle it, and the timelines we follow. It covers complaints about
          our service, applications, payments, invoices, refunds, privacy, and the
          security of your account or data.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          2. How to Raise a Complaint
        </h2>

        <h3 className="mt-6 font-display text-lg font-black text-ink">
          Level 1: Customer Support
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Raise a support ticket from your account, email{" "}
            <a href="mailto:support@voyara.com" className="underline">
              support@voyara.com
            </a>
            , or send a WhatsApp message to our customer care number, +91 97245 24455
            (WhatsApp Support – Messages Only; we do not offer voice-call support at
            present).
          </li>
          <li>
            For payments, invoices and refunds, you can also email{" "}
            <a href="mailto:billing@voyara.com" className="underline">
              billing@voyara.com
            </a>
            .
          </li>
          <li>
            For privacy questions and data requests, email{" "}
            <a href="mailto:privacy@voyara.com" className="underline">
              privacy@voyara.com
            </a>
            .
          </li>
          <li>
            If you think your account has been accessed without your permission, or
            you have found a security problem, email{" "}
            <a href="mailto:support@voyara.com" className="underline">
              support@voyara.com
            </a>{" "}
            with &quot;Security&quot; in the subject line. Never send us your password
            or one-time codes.
          </li>
        </ul>
        <p>
          Please include your name, the email address linked to your account, your
          Application Reference Number if you have one, and a short description of the
          problem. If you contact us by WhatsApp message, we will confirm your
          complaint to you by email so that you have a written record.
        </p>

        <h3 className="mt-6 font-display text-lg font-black text-ink">
          Level 2: Grievance Officer
        </h3>
        <p>
          If you are not satisfied with the response at Level 1, or you have not
          received a response within the timelines below, write to our Grievance
          Officer at{" "}
          <a href="mailto:grievance@voyara.com" className="underline">
            grievance@voyara.com
          </a>
          , quoting your complaint reference. You can also write to the Grievance
          Officer directly at any time.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          3. Tracking Your Complaint
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            We give every complaint a reference, such as your support ticket number,
            and tell you what it is when we acknowledge your complaint. Please quote
            it when you contact us about the complaint.
          </li>
          <li>
            With our acknowledgement, we send you by email a copy of your complaint as
            we have recorded it.
          </li>
          <li>
            We keep you informed of progress and tell you if we need more information
            from you.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">4. Timelines</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Acknowledgement:</strong> within <strong>48 hours</strong> of
            receiving your complaint.
          </li>
          <li>
            <strong>Resolution:</strong> within <strong>one month</strong> of
            receiving your complaint. We will send you a written response explaining
            our decision and the reasons for it.
          </li>
          <li>
            <strong>Refunds:</strong> refund requests also follow the specific
            timelines in our{" "}
            <Link href="/refund-cancellation" className="underline">
              Refund and Cancellation Policy
            </Link>
            .
          </li>
        </ul>
        <p>
          Where a complaint depends on an authority, embassy, consulate or visa
          centre, we tell you what we have done and what we are waiting for, but the
          timeline for our own response still applies.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          5. Grievance Officer
        </h2>
        <p>
          <strong>Name:</strong> Ms Priya Nair
          <br />
          <strong>Designation:</strong> Grievance Officer, Compliance and Operations
          Cell
          <br />
          <strong>Email:</strong>{" "}
          <a href="mailto:grievance@voyara.com" className="underline">
            grievance@voyara.com
          </a>
          <br />
          <strong>WhatsApp Support – Messages Only:</strong> +91 97245 24455 (our
          customer care number; send a message and ask for the Grievance Officer; we
          do not offer voice-call support at present)
          <br />
          <strong>Support hours:</strong> Monday to Saturday, 9:30 AM to 6:30 PM IST,
          except public holidays
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          6. Other Options
        </h2>
        <p>
          You can use these at any time. Using our process first does not stop you
          from using them.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>National Consumer Helpline:</strong> call 1915 or visit{" "}
            <a
              href="https://consumerhelpline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              consumerhelpline.gov.in
            </a>
            .
          </li>
          <li>
            <strong>Consumer commissions:</strong> you can file a consumer complaint
            under the Consumer Protection Act, 2019, including online at{" "}
            <a
              href="https://edaakhil.nic.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              edaakhil.nic.in
            </a>
            .
          </li>
          <li>
            <strong>Payment problems:</strong> for a failed or disputed card, UPI or
            net banking transaction, you can also contact your bank or payment
            provider.
          </li>
          <li>
            <strong>Other remedies:</strong> any other grievance or regulatory remedy
            available to you by law.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          7. Company Details
        </h2>
        <p>
          <strong>Operator:</strong> Blueharbor Travel Private Limited
          <br />
          <strong>Registered office:</strong> 4th Floor, Harbour View Chambers, Marine Drive, Kochi, Kerala 682031, India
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
          <strong>Customer support:</strong>{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          | <strong>WhatsApp Support – Messages Only:</strong> +91 97245 24455 (we do
          not offer voice-call support at present) | <strong>General information:</strong>{" "}
          <a href="mailto:info@voyara.com" className="underline">
            info@voyara.com
          </a>
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          8. Changes to This Policy
        </h2>
        <p>
          We may update this policy when our process or the law changes. The
          effective date at the top of this page shows when it was last updated.
          Previous versions of this policy are available on request from{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>
          .
        </p>

        <hr className="my-8 border-slate-200" />

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          Part B: Customer Care Policy
        </h2>
        <p className="text-xs font-semibold text-slate-500">
          Version 1.1. Effective date: 20 December 2026.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B1. About this policy
        </h2>
        <p>
          <strong>Voyara</strong> is operated by Blueharbor Travel Private
          Limited. This policy explains how you can contact us, when we are
          available, how quickly we respond, and what to do if you are not satisfied.
        </p>
        <p>
          It applies to anyone who uses, or is thinking of using, Voyara: travellers,
          people applying on behalf of family members, and business customers.
        </p>
        <p>
          It does not change your rights under our{" "}
          <Link href="/terms" className="underline">
            Terms of Service
          </Link>
          ,{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>{" "}
          or the Grievance Redressal Policy in Part A of this page. If anything in
          this policy appears to give you less than those policies, those policies
          apply.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B2. How to contact us
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>
              Support ticket from your account</strong>{" "}
            (use it for: questions about an existing application, documents, payments,
            cancellations, refunds and complaints): Sign in, open Account, then
            Support, and create a ticket. Your ticket is linked to your account and
            gets a reference such as VOY-T-XXXXXX. This is the fastest route for
            existing applications.
          </li>
          <li>
            <strong>Email</strong> (use it for: any question, request or complaint):{" "}
            <a href="mailto:support@voyara.com" className="underline">
              support@voyara.com
            </a>
          </li>
          <li>
            <strong>WhatsApp Support – Messages Only</strong> (use it for: questions,
            updates, complaints and refund or cancellation requests): +91 97245 24455.
            This number accepts WhatsApp messages only. We do not offer voice-call or
            video-call support at present.
          </li>
          <li>
            <strong>Contact form</strong> (use it for: general questions, new
            destinations, corporate accounts and partnerships):{" "}
            <Link href="/contact" className="underline">
              voyara.com/contact
            </Link>
            . You receive a reference such as VOY-L-XXXXXX.
          </li>
          <li>
            <strong>Payments, invoices and refunds</strong> (use it for: billing
            questions and refund requests):{" "}
            <a href="mailto:billing@voyara.com" className="underline">
              billing@voyara.com
            </a>
            , or any of the channels above
          </li>
          <li>
            <strong>Privacy and your data</strong> (use it for: privacy questions and
            data requests):{" "}
            <a href="mailto:privacy@voyara.com" className="underline">
              privacy@voyara.com
            </a>
          </li>
          <li>
            <strong>Grievance Officer</strong> (use it for: complaints that have not
            been resolved, or that you want to raise directly):{" "}
            <a href="mailto:grievance@voyara.com" className="underline">
              grievance@voyara.com
            </a>
            . See section B6 and Part A.
          </li>
        </ul>
        <p>
          Please include your name, the email address linked to your account and your
          Application Reference Number if you have one.
        </p>
        <p>
          <strong>
            Please do not send passport copies or other documents by WhatsApp or
            email.
          </strong>{" "}
          Upload documents only inside your application on{" "}
          <a href="https://www.voyara.com/" className="underline">
            www.voyara.com
          </a>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B3. Support hours
        </h2>
        <p>
          Our support team is available{" "}
          <strong>Monday to Saturday, 9:30 AM to 6:30 PM IST</strong>, except public
          holidays. We do not offer 24-hour support.
        </p>
        <p>
          You can send us a ticket, email or WhatsApp message at any time. If you
          email us, you will normally receive an automatic reply confirming that your
          message has arrived. Messages received outside support hours are answered
          on the next day on which support is open. The 48-hour acknowledgement in
          section B5 still applies on Sundays and public holidays.
        </p>
        <p>
          Refund time limits are counted in <strong>business days</strong>, as stated
          in our{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>
          . Business days are different from support hours.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">B4. Language</h2>
        <p>We provide support in English.</p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B5. Our response times
        </h2>
        <p>
          <strong>When we treat your message as received.</strong> A question,
          complaint, cancellation request or refund request is treated as received at
          the time your support ticket, email or WhatsApp message reaches us, even if
          that is outside support hours.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>A general question:</strong> Reply with an answer or tell you what
            we need. <strong>Time limit:</strong> We aim to reply within one business
            day during support hours
          </li>
          <li>
            <strong>A complaint:</strong> Acknowledge it, give you a reference and
            send you by email a copy of your complaint as we recorded it.{" "}
            <strong>Time limit:</strong> Within 48 hours of receiving it, including
            over Sundays and public holidays
          </li>
          <li>
            <strong>A complaint:</strong> Send you a written decision with reasons.{" "}
            <strong>Time limit:</strong> Within one month of receiving it, or any
            shorter time the law requires
          </li>
          <li>
            <strong>A cancellation or refund request:</strong> Acknowledge it and give
            you a reference. <strong>Time limit:</strong> Within 48 hours of
            receiving it
          </li>
          <li>
            <strong>A cancellation or refund request:</strong> Tell you our decision,
            with a written calculation. <strong>Time limit:</strong> As soon as we
            can. We keep you informed, and if we need more information we tell you
            exactly what we need. If your request is also a complaint, the complaint
            time limits above apply.
          </li>
          <li>
            <strong>An approved refund:</strong> Credit it to your original payment
            method. <strong>Time limit:</strong> Within 5 to 7 business days from the
            date of approval
          </li>
        </ul>
        <p>
          Your reference is your support ticket number, such as VOY-T-XXXXXX, or, if
          you contacted us by email or WhatsApp, a reference we give you in our
          acknowledgement. Please quote it whenever you contact us about the same
          matter.
        </p>
        <p>
          These times are the longest we take. Where a shorter time applies by law or
          under Reserve Bank of India rules, the shorter time applies. Full refund
          rules are in our{" "}
          <Link href="/refund-cancellation" className="underline">
            Refund and Cancellation Policy
          </Link>
          .
        </p>
        <p>
          If your request depends on an embassy, consulate, visa centre or other
          authority, we tell you what we have done and what we are waiting for. Our
          own response times still apply.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B6. Complaints and escalation
        </h2>
        <p>
          <strong>Step 1: Customer Support.</strong> Raise your complaint by support
          ticket, by email to{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          or by WhatsApp message to +91 97245 24455. If you complain by WhatsApp, we
          also confirm your complaint to you by email so that you have a written
          record.
        </p>
        <p>
          <strong>Step 2: Grievance Officer.</strong> If you are not satisfied with
          our response, or we have not met the times in section B5, write to our
          Grievance Officer, quoting your complaint reference. You can also write to
          the Grievance Officer directly at any time. The Grievance Officer
          acknowledges your complaint within 48 hours and resolves it within one
          month of receipt.
        </p>
        <p>
          The Grievance Officer&apos;s details are in Part A, section 5. Our full
          complaint process is in Part A, and the other options you can use at any
          time, including the National Consumer Helpline and consumer commissions, are
          in Part A, section 6. Using our process first does not stop you from using
          them.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B7. What we will never ask you for
        </h2>
        <p>
          To keep you safe, Voyara staff will <strong>never</strong> ask you, on
          WhatsApp, by email, by telephone or in any other way, for:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>your account password;</li>
          <li>one-time passwords (OTPs) or verification codes;</li>
          <li>card numbers, card expiry dates or card security codes (CVV);</li>
          <li>UPI PINs, net banking passwords or other banking passwords.</li>
        </ul>
        <p>
          You make payments only on the secure payment page shown in your Voyara
          application. We will not ask you to pay into a personal bank account or by
          a payment link sent from an unknown number.
        </p>
        <p>
          Our only WhatsApp support number is <strong>+91 97245 24455</strong>. If
          someone contacts you from another number claiming to be Voyara and asks
          for any of the details above, do not reply. Report it to{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          with &quot;Security&quot; in the subject line.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B8. Accessibility
        </h2>
        <p>We want everyone to be able to reach us.</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            All our support is available in writing: by support ticket, email or
            WhatsApp message.
          </li>
          <li>
            If you have difficulty using these channels, a family member, friend or
            other person you choose can contact us for you. We may ask you to confirm
            by email that they can act for you before we discuss your application with
            them.
          </li>
          <li>
            If you need information in a different format, or more time to respond to
            a request from us, tell us and we will try to help.
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B9. How we treat you
        </h2>
        <p>
          We aim to be polite, clear and honest. We tell you what we can and cannot
          do. Voyara is a private visa facilitation service. Visa decisions are made
          only by the relevant embassy, consulate or immigration authority, and we
          cannot influence them (see our{" "}
          <Link href="/visa-disclaimer" className="underline">
            Visa Disclaimer
          </Link>
          ).
        </p>
        <p>
          We ask that you treat our staff with respect. We may stop replying in a
          chat that contains abuse or threats, but we will still deal with your
          application and any complaint by email.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B10. Records and your data
        </h2>
        <p>
          We keep a record of your requests, complaints and our replies, including
          support tickets, emails and WhatsApp messages, so that we can help you and
          meet our legal duties. We handle this information as set out in our{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B11. Changes to this policy
        </h2>
        <p>
          Part A, section 8 also applies to this policy. Changes never reduce a time
          limit or refund already promised to you for an application you have paid
          for.
        </p>

        <h2 className="mt-8 font-display text-xl font-black text-ink">
          B12. Company and contact details
        </h2>
        <p>
          Our company details are in Part A, section 7.{" "}
          <strong>Customer care:</strong>{" "}
          <a href="mailto:support@voyara.com" className="underline">
            support@voyara.com
          </a>{" "}
          | <strong>WhatsApp Support – Messages Only:</strong> +91 97245 24455 (we do
          not offer voice-call support at present) | <strong>Support hours:</strong>{" "}
          Monday to Saturday, 9:30 AM to 6:30 PM IST, except public holidays.
        </p>
      </div>
    </div>
  );
}
