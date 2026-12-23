'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import {
  DESTINATION_FILTER_CHIPS,
  DestinationCategory,
  EXPLORE_DESTINATIONS,
} from '@/data/destinationsData';

export default function ExploreDestinationsClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | DestinationCategory>('all');
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return EXPLORE_DESTINATIONS.filter((item) => {
      const matchesCat = activeFilter === 'all' || item.categories.includes(activeFilter);
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.regionMeta.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.searchKeywords.includes(q);
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, activeFilter]);

  const countText = `Showing ${filteredDestinations.length} destination${
    filteredDestinations.length === 1 ? '' : 's'
  } across Sri Lanka`;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            <div className="max-w-3xl flex flex-col gap-3">
              <span className="font-label text-label-md text-light-on-secondary-container">
                Island Directory • 8 Curated Regions
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Explore Sri Lanka Destinations
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Filter by landscape, monsoon season, or travel style to build your ideal Sri Lankan
                route.
              </p>
            </div>

            {/* Search + Filter Bar */}
            <div className="bg-light-surface rounded-xl border border-warm-sand-border p-4 shadow-sm flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
              <div className="relative flex-1 max-w-md flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3.5 text-light-on-secondary-container text-title-lg"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  id="dest-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Ella, Sigiriya, Galle, Yala..."
                  className="w-full rounded-full border border-warm-sand-border bg-light-surface pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
                />
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Destination category filters"
              >
                {DESTINATION_FILTER_CHIPS.map((chip) => {
                  const isActive = activeFilter === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(chip.id)}
                      className={
                        isActive
                          ? 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors'
                          : 'px-4 py-2 rounded-full border border-warm-sand-border bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors'
                      }
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Destination Grid */}
        <section className="py-14 md:py-16 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-body text-body-md text-light-on-surface-variant">{countText}</p>
              <Link
                href="/#trip-planner"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline"
              >
                <span>Open Trip Planner</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            {filteredDestinations.length === 0 ? (
              <div className="rounded-xl border border-warm-sand-border bg-light-surface-container-low p-10 text-center flex flex-col items-center gap-3">
                <p className="font-body text-body-lg text-light-on-surface">
                  No destinations matched your current search or filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filteredDestinations.map((dest) => (
                  <article
                    key={dest.id}
                    className="h-full bg-light-surface rounded-lg border border-warm-sand-border shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform duration-surface-enter"
                  >
                    <div>
                      <Link
                        href={`/explore-destinations/${dest.id}`}
                        className="block relative aspect-[4/3] overflow-hidden bg-light-surface-container-low"
                      >
                        <Image
                          src={dest.image}
                          alt={dest.imageAlt}
                          fill
                          className="object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface/95 font-label text-label-sm ${
                            dest.badgeTone === 'tertiary'
                              ? 'text-light-tertiary'
                              : 'text-light-on-surface'
                          }`}
                        >
                          {dest.badge}
                        </span>
                      </Link>
                      <div className="p-6 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-light-on-secondary-container">
                            {dest.regionMeta}
                          </span>
                          <span className="font-label text-label-sm text-light-tertiary shrink-0">
                            {dest.rating}
                          </span>
                        </div>
                        <h2 className="font-title text-title-lg text-light-on-surface">
                          <Link
                            href={`/explore-destinations/${dest.id}`}
                            className="hover:text-light-secondary transition-colors"
                          >
                            {dest.title}
                          </Link>
                        </h2>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {dest.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <span className="px-2.5 py-1 rounded-full bg-light-surface-dim font-label text-label-sm text-light-on-surface">
                            {dest.bestSeason}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-light-surface-dim font-label text-label-sm text-light-on-surface">
                            {dest.recommendedStay}
                          </span>
                        </div>
                      </div>
                    </div>
                    <footer className="px-6 pb-6 pt-3 border-t border-warm-sand-border flex items-center justify-between gap-3">
                      <Link
                        href={dest.ctaHref}
                        className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity"
                      >
                        {dest.ctaLabel}
                      </Link>
                      <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                        {dest.staysCountLabel}
                      </span>
                    </footer>
                  </article>
                ))}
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
