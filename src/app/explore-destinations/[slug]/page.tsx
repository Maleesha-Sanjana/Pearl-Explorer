import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DestinationDetailClient from '@/components/DestinationDetailClient';
import { EXPLORE_DESTINATIONS, getDestinationBySlug } from '@/data/destinationsData';

interface DestinationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return EXPLORE_DESTINATIONS.map((dest) => ({
    slug: dest.id,
  }));
}

export async function generateMetadata({
  params,
}: DestinationDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return { title: 'Destination Not Found — Pearl Explorer' };
  }
  return {
    title: `Pearl Explorer — ${destination.detailHeadline}`,
    description: destination.detailSummary,
  };
}

export default async function DestinationDetailPage({ params }: DestinationDetailPageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return <DestinationDetailClient destination={destination} />;
}
