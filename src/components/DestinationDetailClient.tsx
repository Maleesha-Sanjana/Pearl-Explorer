'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import GuideAvatar from '@/components/GuideAvatar';
import Navbar from '@/components/Navbar';
import { ExploreDestinationItem } from '@/data/destinationsData';

interface DestinationDetailClientProps {
  destination: ExploreDestinationItem;
}

export default function DestinationDetailClient({ destination }: DestinationDetailClientProps) {
  const [addedToTrip, setAddedToTrip] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const [mainPhoto, secondPhoto, thirdPhoto] = destination.galleryImages;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Top Hero & Gallery Band */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-10 md:py-14">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-7">
            <Link
              href="/explore-destinations"
              className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to All Destinations</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Overview */}
              <div className="lg:col-span-6 flex flex-col gap-5">
                <span className="font-label text-label-md text-light-on-secondary-container">
                  {destination.eyebrow}
                </span>
                <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  {destination.detailHeadline}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {destination.detailSummary}
                </p>

                {/* Metadata Pills */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1.5 rounded-full bg-light-surface border border-warm-sand-border font-label text-label-sm text-light-on-surface">
                    {destination.bestSeason}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-light-surface border border-warm-sand-border font-mono text-label-sm text-light-on-surface tabular-nums">
                    {destination.distanceLabel}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                    {destination.recommendedDuration}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setAddedToTrip((prev) => !prev)}
                    className={
                      addedToTrip
                        ? 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg transition-colors'
                        : 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity'
                    }
                  >
                    <span>
                      {addedToTrip
                        ? `Added ${destination.shortName} to My Trip`
                        : `Add ${destination.shortName} to My Trip`}
                    </span>
                    {addedToTrip && (
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        check
                      </span>
                    )}
                  </button>

                  <Link
                    href="/tour-guides"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-surface border border-warm-sand-border font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                  >
                    <span>{destination.guideCtaLabel}</span>
                  </Link>
                </div>

                {addedToTrip && (
                  <p className="font-body text-body-sm text-light-tertiary">
                    Saved! Continue customizing your route in the{' '}
                    <Link href="/trip-planner" className="underline font-semibold">
                      Trip Planner
                    </Link>
                    .
                  </p>
                )}
              </div>

              {/* Right 3-Photo Bento Gallery */}
              <div className="lg:col-span-6 flex flex-col gap-3">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-warm-sand-border shadow-sm bg-light-surface-container-low">
                  <Image
                    src={mainPhoto.src}
                    alt={mainPhoto.alt}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-warm-sand-border shadow-sm bg-light-surface-container-low">
                    <Image
                      src={secondPhoto.src}
                      alt={secondPhoto.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-warm-sand-border shadow-sm bg-light-surface-container-low">
                    <Image
                      src={thirdPhoto.src}
                      alt={thirdPhoto.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Top Experiences + Recommended Guide Band */}
        <section className="py-14 md:py-16 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Top Experiences Grid */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Top Experiences in {destination.shortName}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.experiences.map((exp) => (
                  <article
                    key={exp.title}
                    className="rounded-xl border border-warm-sand-border bg-light-surface p-5 shadow-sm flex flex-col gap-2"
                  >
                    <span className="font-mono text-label-sm text-light-on-secondary-container">
                      {exp.timeOrTag}
                    </span>
                    <h3 className="font-title text-title-md text-light-on-surface">{exp.title}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {exp.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Recommended Guide Card */}
            <aside className="lg:col-span-5 rounded-xl border border-warm-sand-border bg-light-surface-container-low p-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Recommended Guide for {destination.shortName}
              </h2>

              <div className="flex items-center gap-3.5">
                <GuideAvatar
                  src={destination.recommendedGuide.avatar}
                  alt={destination.recommendedGuide.name}
                  name={destination.recommendedGuide.name}
                  size={56}
                  className="w-14 h-14"
                />
                <div>
                  <div className="font-title text-title-md text-light-on-surface">
                    {destination.recommendedGuide.name}
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant flex flex-wrap items-center gap-1">
                    <span>{destination.recommendedGuide.credential}</span>
                    <span>•</span>
                    <span className="font-semibold text-light-on-surface tabular-nums">
                      {destination.recommendedGuide.rating}
                    </span>
                    <span
                      className="material-symbols-outlined icon-filled text-label-md text-warning"
                      aria-hidden="true"
                    >
                      star
                    </span>
                    <span>({destination.recommendedGuide.tripsCount} trips)</span>
                  </div>
                  <div className="font-mono text-label-md text-light-primary tabular-nums mt-0.5">
                    ${destination.recommendedGuide.ratePerDay} / day
                  </div>
                </div>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant italic">
                {destination.recommendedGuide.quote}
              </p>

              <Link
                href={`/tour-guides/${destination.recommendedGuide.firstName.toLowerCase()}`}
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity"
              >
                <span>View {destination.recommendedGuide.firstName}&apos;s Profile &amp; Chat</span>
              </Link>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
