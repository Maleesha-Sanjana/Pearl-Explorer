import type { Metadata } from 'next';
import ExploreDestinationsClient from '@/components/ExploreDestinationsClient';

export const metadata: Metadata = {
  title: 'Pearl Explorer — Explore Destinations',
  description:
    'Explore 8 curated destinations across Sri Lanka — filter by hill country, cultural triangle, beaches, or wildlife safaris.',
};

export default function ExploreDestinationsPage() {
  return <ExploreDestinationsClient />;
}
