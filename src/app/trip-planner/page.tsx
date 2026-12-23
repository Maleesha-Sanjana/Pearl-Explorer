import type { Metadata } from 'next';
import TripPlannerPageClient from '@/components/TripPlannerPageClient';

export const metadata: Metadata = {
  title: 'Pearl Explorer — Plan Your Trip',
  description:
    'Customize your day-by-day Sri Lanka itinerary, collaborate with a licensed local guide, and review transparent USD trip costs.',
};

export default function TripPlannerPage() {
  return <TripPlannerPageClient />;
}
