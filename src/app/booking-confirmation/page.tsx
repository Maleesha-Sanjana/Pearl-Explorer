import type { Metadata } from 'next';
import { Suspense } from 'react';
import BookingConfirmationClient from '@/components/BookingConfirmationClient';

export const metadata: Metadata = {
  title: 'Booking Confirmation | Pearl Explorer',
  description:
    'Your Sri Lanka trip is booked! View your instant e-voucher, booking reference #PE-2027-8841, guide WhatsApp contact, and confirmed itinerary components.',
};

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface-dim" />}>
      <BookingConfirmationClient />
    </Suspense>
  );
}
