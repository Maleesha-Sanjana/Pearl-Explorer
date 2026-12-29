import type { Metadata } from 'next';
import HotelsPageClient from '@/components/HotelsPageClient';

export const metadata: Metadata = {
  title: 'Pearl Explorer — Hotels & Eco-Resorts',
  description:
    'Browse verified Sri Lankan boutique villas, misty tea sanctuaries, safari camps, and heritage manors.',
};

export default function HotelsPage() {
  return <HotelsPageClient />;
}
