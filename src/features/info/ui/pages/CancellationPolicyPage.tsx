'use client';

import Link from 'next/link';
import { InfoPageLayout } from '../components/InfoPageLayout';

export const CancellationPolicyPage = () => {
  return (
    <InfoPageLayout width="wide">
      <div className="space-y-8">
        <div className="space-y-3 text-center">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">
            Legal
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Cancellation Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: December 17, 2026
          </p>
        </div>

        <div className="info-prose">
          <p>
            This Cancellation Policy explains how booking cancellations and
            refunds work on the Arentzo rental marketplace.
          </p>

          <h2>Overview</h2>
          <p>
            Arentzo connects renters with service providers. Cancellation rules
            depend on how far in advance you cancel before your scheduled
            pick-up or delivery time.
          </p>

          <h2>Standard bookings</h2>
          <ul>
            <li>
              <strong>48+ hours before pick-up:</strong> You qualify for a{' '}
              <strong>full refund</strong> of rental amounts already paid.
              Refunds are processed to your original payment method within 5–7
              business days after cancellation.
            </li>
            <li>
              <strong>Under 48 hours before pick-up:</strong> Cancellation is
              allowed, but <strong>refunds are handled by the service
              provider</strong> according to their policy and item availability.
              Arentzo does not guarantee a fixed refund amount in this window.
            </li>
            <li>
              <strong>Pending approval:</strong> If your booking is not yet
              confirmed by the provider, you may cancel at any time. Any amount
              paid will be fully refunded.
            </li>
          </ul>

          <h2>Security deposit</h2>
          <p>
            If a security deposit was collected, it is refunded separately after
            return inspection when applicable. Deposits are not affected by the
            48-hour rental charge rule unless stated otherwise by the provider.
          </p>

          <h2>Subscription plans</h2>
          <p>
            Subscription cancellations stop future billing at the end of the
            current cycle. Refund handling for the active period is coordinated
            by the service provider and platform support.
          </p>

          <h2>Provider-initiated cancellations</h2>
          <p>
            If a service provider cancels your booking, you will receive a full
            refund of amounts paid for that booking.
          </p>

          <h2>How to cancel</h2>
          <p>
            Open your booking details in the Arentzo app, tap{' '}
            <strong>Cancel Booking</strong>, and follow the guided steps. Your
            booking status will update to cancelled immediately once confirmed.
          </p>

          <h2>Need help?</h2>
          <p>
            Contact Arentzo support through the{' '}
            <Link href="/faqs">Help Center</Link> or our{' '}
            <Link href="/contact-us">Contact Us</Link> page if you have
            questions about a cancellation or refund.
          </p>
        </div>
      </div>
    </InfoPageLayout>
  );
};
