import type { Metadata } from 'next';
import SafariActivitiesClient from '@/components/SafariActivitiesClient';

export const metadata: Metadata = {
  title: 'Safari & Outdoor Adventures | Pearl Explorer',
  description:
    'Book ethical 4x4 national park safaris in Yala, Minneriya, and Udawalawe, Mirissa whale watching cruises, Diyaluma waterfall hikes, and cultural workshops.',
};

export default function SafariActivitiesPage() {
  return <SafariActivitiesClient />;
}
