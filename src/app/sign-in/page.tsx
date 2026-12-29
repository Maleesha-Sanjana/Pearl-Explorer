import type { Metadata } from 'next';
import { Suspense } from 'react';
import SignInClient from '@/components/SignInClient';

export const metadata: Metadata = {
  title: 'Sign In | Pearl Explorer',
  description:
    'Sign in or create a Pearl Explorer account to manage your saved Sri Lankan itineraries, chat with your local guide, and confirm bookings.',
};

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface-dim" />}>
      <SignInClient />
    </Suspense>
  );
}
