import type { Metadata } from 'next';
import FestivalsPageClient from '@/components/FestivalsPageClient';

export const metadata: Metadata = {
  title: 'Sri Lankan Festivals & Events | Pearl Explorer',
  description:
    'Plan your visit around Kandy Esala Perahera, Vesak Lantern Festival, Sinhala & Tamil New Year, Poson Poya in Mihintale, and Jaffna/Galle cultural gatherings.',
};

export default function FestivalsPage() {
  return <FestivalsPageClient />;
}
