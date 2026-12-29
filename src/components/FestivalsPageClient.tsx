'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import {
  CULTURAL_EVENTS,
  CulturalEventItem,
  FEATURED_FESTIVALS,
} from '@/data/landingData';

export default function FestivalsPageClient() {
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [savedFestivalIds, setSavedFestivalIds] = useState<string[]>([]);
  const [activeEvent, setActiveEvent] = useState<CulturalEventItem | null>(null);

  const toggleSavedFestival = (id: string) => {
    setSavedFestivalIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-light-surface">
        {/* Warm Sand Cultural Header */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-3">
            <span className="font-label text-label-md text-light-on-secondary-container">
              Cultural Calendar • Island-Wide
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Sri Lankan Festivals &amp; Events
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Plan your visit around grand Kandyan processions, glowing Vesak lanterns, and coastal
              literary gatherings.
            </p>
          </div>
        </section>

        {/* Featured Split Cards + Cultural Events */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
            {savedFestivalIds.length > 0 && (
              <div className="rounded-xl border border-light-tertiary/40 bg-light-tertiary-container/40 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="font-body text-body-md text-light-on-surface">
                  <strong className="font-semibold">{savedFestivalIds.length}</strong> cultural
                  festival{savedFestivalIds.length === 1 ? '' : 's'} added to your trip dates.
                </p>
                <Link
                  href="/trip-planner"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline"
                >
                  <span>Align Itinerary Dates</span>
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            )}

            {/* Top 2 Split Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {FEATURED_FESTIVALS.map((festival) => {
                const isAdded = savedFestivalIds.includes(festival.id);
                return (
                  <article
                    key={festival.id}
                    className="bg-light-surface-dim rounded-xl border border-warm-sand-border shadow-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
                  >
                    <div className="sm:col-span-5 relative min-h-[220px] sm:min-h-full bg-light-surface-container-low">
                      <Image
                        src={festival.image}
                        alt={festival.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 280px"
                        className="object-cover"
                      />
                    </div>

                    <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-5">
                      <div className="flex flex-col gap-2">
                        <span className="font-label text-label-sm text-light-on-secondary-container">
                          {festival.dateMeta}
                        </span>
                        <h2 className="font-headline text-headline-sm text-light-on-surface">
                          {festival.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                          {festival.description}
                        </p>
                        <p className="font-body text-label-sm text-light-tertiary pt-1">
                          Tip: {festival.etiquetteTip}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => toggleSavedFestival(festival.id)}
                          className={
                            isAdded
                              ? 'px-5 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                              : 'px-5 py-2 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-md text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors'
                          }
                        >
                          {isAdded ? 'Added to Trip ✓' : 'Add to Trip'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom 3 Cultural Events */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {CULTURAL_EVENTS.map((eventItem) => {
                const isSelected = activeEvent?.id === eventItem.id;
                return (
                  <article
                    key={eventItem.id}
                    className={
                      isSelected
                        ? 'bg-light-surface rounded-xl border-2 border-light-primary p-6 shadow-sm flex flex-col justify-between gap-4 transition-colors'
                        : 'bg-light-surface rounded-xl border border-warm-sand-border p-6 shadow-sm flex flex-col justify-between gap-4 hover:border-light-primary/60 transition-colors'
                    }
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm text-light-on-secondary-container">
                        {eventItem.dateMeta}
                      </span>
                      <h2 className="font-title text-title-lg text-light-on-surface">
                        {eventItem.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {eventItem.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveEvent((prev) => (prev?.id === eventItem.id ? null : eventItem))
                      }
                      className="self-start inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline"
                    >
                      <span>{isSelected ? 'Hide Details' : 'View Details →'}</span>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Expandable Cultural Event Guide Detail Panel */}
            {activeEvent && (
              <div className="rounded-xl border border-warm-sand-border bg-light-surface-container-low p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-col gap-2 max-w-3xl">
                  <span className="font-label text-label-sm text-light-tertiary">
                    {activeEvent.dateMeta} • Best in {activeEvent.bestLocations}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {activeEvent.title} — Visitor Guide
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {activeEvent.whatToExpect}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface pt-1">
                    <strong>Travel Etiquette:</strong> {activeEvent.etiquetteTip}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleSavedFestival(activeEvent.id)}
                    className={
                      savedFestivalIds.includes(activeEvent.id)
                        ? 'px-5 py-2.5 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md'
                        : 'px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95'
                    }
                  >
                    {savedFestivalIds.includes(activeEvent.id)
                      ? 'Added to Trip ✓'
                      : 'Add Festival Dates'}
                  </button>
                  <Link
                    href="/trip-planner"
                    className="px-5 py-2.5 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-md text-light-on-surface hover:border-light-primary"
                  >
                    Open Trip Planner
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
