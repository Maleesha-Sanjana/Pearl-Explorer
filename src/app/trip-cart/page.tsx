import type { Metadata } from 'next';
import TripCartClient from '@/components/TripCartClient';

export const metadata: Metadata = {
  title: 'My Trip Cart | Pearl Explorer',
  description:
    'Review your selected Sri Lankan boutique hotels, licensed SLTDA tour guide, private chauffeur vehicle, and wildlife safaris in one unified booking.',
};

export default function TripCartPage() {
  return <TripCartClient />;
}
