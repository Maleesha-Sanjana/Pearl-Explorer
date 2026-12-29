import type { Metadata } from 'next';
import TransportPageClient from '@/components/TransportPageClient';

export const metadata: Metadata = {
  title: 'Cars, Vans & Airport Transfers | Pearl Explorer',
  description:
    'Book insured A/C cars, Toyota KDH vans, CMB airport pickups, Kandy-to-Ella scenic train seats, and SLTDA-licensed Sri Lankan chauffeur-guides.',
};

export default function TransportPage() {
  return <TransportPageClient />;
}
