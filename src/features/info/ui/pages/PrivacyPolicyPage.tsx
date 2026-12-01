'use client';

import Link from 'next/link';

import { InfoPageLayout } from '../components/InfoPageLayout';

export const PrivacyPolicyPage = () => {
  return (
    <InfoPageLayout width="wide">
      <div className="space-y-8">
        <header className="space-y-3 text-center">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Legal</p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: <time dateTime="2026-12-01">1 December 2026</time>
          </p>
        </header>

        <div className="info-prose">
          <p>
            VELORIA TECH (OPC) PRIVATE LIMITED operates the Arentzo rental marketplace.
            This policy explains how we handle personal data when you use the Arentzo
            app, <a href="https://arentzo.com">arentzo.com</a>, or our support services.
          </p>

          <h2>Information we collect and why</h2>
          <ul>
            <li>
              <strong>Account and profile.</strong> When you register or update your profile,
              you can provide your name, email, phone number, profile photo, date of birth
              and gender, depending on the fields you use. We use this information to
              create and manage your account, verify it where needed and provide the
              relevant rental or provider features. If you choose a supported sign-in
              provider such as Google, Facebook or Apple, we receive the account
              identifier and profile details it makes available, such as name and email.
            </li>
            <li>
              <strong>Addresses and location.</strong> We collect the addresses you enter,
              along with precise coordinates (latitude and longitude) associated with
              saved or selected addresses. If you
              allow device location access, the app can use your location to help you
              find nearby listings or select an address. We use address and location
              information for search, service availability, delivery and pickup.
            </li>
            <li>
              <strong>Rentals, listings and communications.</strong> We collect booking
              details and records, such as items, rental dates, amounts, status and
              delivery, pickup or return information. We collect messages you send
              through Arentzo and information you give to support. When you choose to
              upload them, we also collect listing photos or images documenting item
              condition or handover. We use these records to run the marketplace,
              complete rentals, and handle support, disputes and misuse.
            </li>
            <li>
              <strong>Identity and provider verification.</strong> When a booking or
              provider verification requires it, we collect the identity numbers,
              details and document images you submit. These may include a
              government-issued ID. We use them to verify identity or eligibility,
              help prevent fraud and meet applicable obligations.
            </li>
            <li>
              <strong>Payments and payouts.</strong> We collect order amounts, payment
              references and payment or refund status to record transactions and
              resolve payment issues. For online checkout, PayU processes your payment
              details. Rental providers can submit payout information such as the
              account holder name, bank account number and IFSC so we can administer
              payouts.
            </li>
            <li>
              <strong>Device, usage and diagnostics.</strong> We may receive IP
              addresses, device and browser information, app activity, installation
              or device identifiers and crash or diagnostic reports when you use the
              service. We use Firebase Analytics and Crashlytics in the app to
              understand how Arentzo is used and diagnose problems. Firebase Cloud
              Messaging uses a device token to deliver notifications such as booking
              and account updates. On the website, browser storage helps remember
              settings and support features such as the cart and checkout.
            </li>
          </ul>
          <p>
            You can manage location, camera, photo library and notification permissions
            in your device settings. Disabling a permission can affect the feature that
            uses it. If you do not supply information required for verification, payment
            or delivery, we may not be able to provide that feature or complete a booking.
          </p>

          <h2>Who receives information</h2>
          <ul>
            <li>
              <strong>Other marketplace users.</strong> Public listing content can be
              seen by people browsing Arentzo. Renters and providers receive the
              information needed to communicate and fulfil their booking, such as
              messages and pickup or delivery details where relevant.
            </li>
            <li>
              <strong>Companies that help run the service.</strong> We share information
              needed for hosting and storage, sign-in, maps and address lookup,
              communications, diagnostics, analytics, and payment processing. See the{' '}
              <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a>
              {' '}and the{' '}
              <a href="https://payu.in/privacy-policy/">PayU Privacy Policy</a>.
              We require companies processing personal data on our behalf to provide
              protections consistent with this policy and applicable privacy requirements.
              Payment and sign-in providers can also apply their own privacy notices
              to information you give them directly.
            </li>
            <li>
              <strong>Legal and business disclosures.</strong> We may disclose information
              where necessary to meet legal obligations, respond to lawful requests,
              investigate fraud or disputes, protect people or the service, or carry out
              a merger, acquisition or similar business transfer.
            </li>
          </ul>
          <p>
            Data may be processed where Arentzo and the companies supporting the service
            operate, including outside your state or country. We use safeguards appropriate
            to the data and processing involved.
          </p>

          <h2 id="delete-your-personal-data">Retention and deletion</h2>
          <p>
            How long we keep data depends on the purpose. We retain account data to
            operate the account, and booking, payment, verification and support records
            as needed to complete transactions, resolve disputes, prevent fraud and comply
            with legal or accounting obligations. When we no longer need personal data
            for those purposes, we delete it or make it no longer identify you.
          </p>
          <p>
            In the app, open <strong>Profile → Settings → Delete account</strong> to
            request deletion. Active rentals or subscriptions may need to be completed
            or cancelled first. Account deletion does not remove records we need to keep
            for the purposes above. If you cannot sign in or want to ask about a
            particular record, see our <Link href="/account-deletion">account deletion page</Link>
            {' '}or email <a href="mailto:support@arentzo.com">support@arentzo.com</a>.
          </p>

          <h2>Your choices and requests</h2>
          <p>
            You can update available profile details in your account. You can also ask
            us to access, correct or delete personal data, or withdraw consent where
            processing relies on it. If you receive optional marketing emails, you can
            use their unsubscribe link or contact us. We may verify your identity
            before acting on a privacy request.
          </p>

          <h2>Security and age eligibility</h2>
          <p>
            We take reasonable steps to protect personal data. No method of
            transmission or storage can be guaranteed secure. Arentzo is for people
            aged 18 or older. If you believe a child has provided personal data,
            contact us so we can review and remove it as appropriate.
          </p>

          <h2>Changes and contact</h2>
          <p>
            We post updates on this page and change the date above. For privacy
            questions or requests, write to{' '}
            <a href="mailto:support@arentzo.com">support@arentzo.com</a> with
            “Privacy Inquiry” or “Data Protection Request” in the subject line.
            Please do not send a password, full payment card details or unsolicited
            identity documents by email.
          </p>
          <ul>
            <li>Phone: <a href="tel:+916361562262">+91 63615 62262</a></li>
            <li>Online: <Link href="/contact-us">Arentzo Contact Us</Link></li>
            <li>
              Mail: VELORIA TECH (OPC) PRIVATE LIMITED, 12-132, Main Road,
              Pedda Devaram Padu, Ammanabrolu, Ongole Mandal, Prakasham 523180,
              Andhra Pradesh, India.
            </li>
          </ul>
        </div>
      </div>
    </InfoPageLayout>
  );
};
