import type { Metadata } from 'next';
import TourGuidesPageClient from '@/components/TourGuidesPageClient';

export const metadata: Metadata = {
  title: 'Pearl Explorer — Tour Guides',
  description:
    'Browse SLTDA licensed Sri Lankan tour guides, filter by language and specialization, and collaborate online on your itinerary.',
};

export default function TourGuidesPage() {
  return <TourGuidesPageClient />;
}
