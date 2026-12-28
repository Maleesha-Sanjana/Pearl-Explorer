import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideProfileClient from '@/components/GuideProfileClient';
import { getTourGuideBySlug, TOUR_GUIDES } from '@/data/landingData';

interface GuideProfilePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TOUR_GUIDES.map((guide) => ({
    slug: guide.id,
  }));
}

export async function generateMetadata({
  params,
}: GuideProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getTourGuideBySlug(slug);
  if (!guide) {
    return { title: 'Guide Not Found — Pearl Explorer' };
  }
  return {
    title: `Pearl Explorer — ${guide.name} (${guide.specialty})`,
    description: guide.aboutLong,
  };
}

export default async function GuideProfilePage({ params }: GuideProfilePageProps) {
  const { slug } = await params;
  const guide = getTourGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  return <GuideProfileClient guide={guide} />;
}
