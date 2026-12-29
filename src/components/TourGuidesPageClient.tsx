'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import GuideAvatar from '@/components/GuideAvatar';
import Navbar from '@/components/Navbar';
import { TOUR_GUIDES, TourGuideItem } from '@/data/landingData';
import { CART_CHANGE_EVENT, getStoredTripCart, toggleTripCartItem } from '@/lib/tripStore';

export default function TourGuidesPageClient() {
  const [languageFilter, setLanguageFilter] = useState('All Languages');
  const [specialtyFilter, setSpecialtyFilter] = useState('All Specializations');
  const [availabilityFilter, setAvailabilityFilter] = useState('Available Any Date');
  const [appliedFilters, setAppliedFilters] = useState({
    language: 'All Languages',
    specialty: 'All Specializations',
    availability: 'Available Any Date',
  });
  const [bookedGuideIds, setBookedGuideIds] = useState<string[]>([]);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const getCartId = (guideId: string) =>
    guideId === 'rohan' ? 'cart-rohan-perera' : `guide-${guideId}`;

  useEffect(() => {
    const syncFromCart = () => {
      const cartIds = new Set(getStoredTripCart().map((entry) => entry.id));
      setBookedGuideIds(
        TOUR_GUIDES.filter((g) => cartIds.has(getCartId(g.id))).map((g) => g.id),
      );
    };
    syncFromCart();
    window.addEventListener(CART_CHANGE_EVENT, syncFromCart);
    return () => window.removeEventListener(CART_CHANGE_EVENT, syncFromCart);
  }, []);

  const handleFindGuides = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedFilters({
      language: languageFilter,
      specialty: specialtyFilter,
      availability: availabilityFilter,
    });
  };

  const filteredGuides = useMemo(() => {
    return TOUR_GUIDES.filter((guide) => {
      if (
        appliedFilters.language !== 'All Languages' &&
        !guide.languages.includes(appliedFilters.language)
      ) {
        return false;
      }
      if (
        appliedFilters.specialty !== 'All Specializations' &&
        guide.specialty !== appliedFilters.specialty
      ) {
        return false;
      }
      if (
        appliedFilters.availability !== 'Available Any Date' &&
        guide.availability !== appliedFilters.availability
      ) {
        return false;
      }
      return true;
    });
  }, [appliedFilters]);

  const toggleBookGuide = (guide: TourGuideItem) => {
    const updated = toggleTripCartItem({
      id: getCartId(guide.id),
      category: 'Tour Guide',
      categoryTone: 'teal',
      dateMeta: 'Jan 14 – Jan 21 (8 days)',
      title: `${guide.name} — Licensed Specialist`,
      subtitle: `${guide.specialty} • ${guide.languages} • $${guide.ratePerDay} / day`,
      price: guide.ratePerDay * 8,
      image: guide.image,
      imageAlt: guide.imageAlt,
      href: `/tour-guides/${guide.id}`,
    });
    const cartIds = new Set(updated.map((entry) => entry.id));
    setBookedGuideIds(
      TOUR_GUIDES.filter((g) => cartIds.has(getCartId(g.id))).map((g) => g.id),
    );
  };

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Page Header & Filter Bar */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="max-w-2xl flex flex-col gap-2.5">
                <span className="font-label text-label-md text-light-on-secondary-container">
                  SLTDA Licensed Specialists
                </span>
                <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  Tour Guide Directory
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Book verified local guides and collaborate with them online to customize your Sri
                  Lankan itinerary.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-tertiary-container text-light-on-tertiary-container self-start md:self-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  forum
                </span>
                <span className="font-label text-label-md">Live Itinerary Co-Creation</span>
              </div>
            </div>

            <form
              onSubmit={handleFindGuides}
              className="bg-light-surface rounded-xl border border-warm-sand-border p-4 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
            >
              <select
                aria-label="Filter by language"
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className="md:col-span-3 rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>All Languages</option>
                <option>English</option>
                <option>German</option>
                <option>French</option>
                <option>Japanese</option>
              </select>

              <select
                aria-label="Filter by specialization"
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                className="md:col-span-3 rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>All Specializations</option>
                <option>Cultural Triangle &amp; Highlands</option>
                <option>Heritage, Tea &amp; Gastronomy</option>
                <option>Wildlife Safari &amp; Photography</option>
              </select>

              <select
                aria-label="Filter by availability"
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="md:col-span-3 rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Available Any Date</option>
                <option>Available Now</option>
                <option>Available Jan – Mar</option>
                <option>Available Feb – Apr</option>
              </select>

              <button
                type="submit"
                className="md:col-span-3 w-full py-2.5 px-5 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
              >
                Find Guides
              </button>
            </form>
          </div>
        </section>

        {/* Guide Cards */}
        <section className="py-14 md:py-16 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            {filteredGuides.length === 0 ? (
              <div className="rounded-xl border border-warm-sand-border bg-light-surface-container-low p-10 text-center flex flex-col items-center gap-3">
                <p className="font-body text-body-lg text-light-on-surface">
                  No licensed guides matched your selected filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLanguageFilter('All Languages');
                    setSpecialtyFilter('All Specializations');
                    setAvailabilityFilter('Available Any Date');
                    setAppliedFilters({
                      language: 'All Languages',
                      specialty: 'All Specializations',
                      availability: 'Available Any Date',
                    });
                  }}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {filteredGuides.map((guide) => {
                  const isBooked = bookedGuideIds.includes(guide.id);
                  return (
                    <article
                      key={guide.id}
                      className="h-full bg-light-surface rounded-xl border border-warm-sand-border shadow-sm p-6 flex flex-col justify-between gap-5"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                          <GuideAvatar
                            src={guide.image}
                            alt={guide.imageAlt}
                            name={guide.name}
                            size={64}
                            className="w-16 h-16"
                          />
                          <div>
                            <h2 className="font-title text-title-lg text-light-on-surface">
                              {guide.name}
                            </h2>
                            <p
                              className={
                                guide.specialtyTone === 'tertiary'
                                  ? 'font-body text-body-sm text-light-tertiary'
                                  : 'font-body text-body-sm text-light-on-secondary-container'
                              }
                            >
                              {guide.specialty}
                            </p>
                            <div className="flex items-center gap-1 mt-1">
                              <span
                                className="material-symbols-outlined icon-filled text-title-sm text-warning"
                                aria-hidden="true"
                              >
                                star
                              </span>
                              <span className="font-label text-label-md text-light-on-surface tabular-nums">
                                {guide.rating}
                              </span>
                              <span className="font-body text-body-sm text-light-on-surface-variant">
                                ({guide.tripsCount} trips)
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {guide.bio}
                        </p>

                        <div className="grid grid-cols-2 gap-3 py-3 border-y border-warm-sand-border">
                          <div>
                            <div className="font-label text-label-sm text-light-on-surface-variant">
                              Languages
                            </div>
                            <div className="font-body text-body-md text-light-on-surface">
                              {guide.languages}
                            </div>
                          </div>
                          <div>
                            <div className="font-label text-label-sm text-light-on-surface-variant">
                              Experience
                            </div>
                            <div className="font-body text-body-md text-light-on-surface">
                              {guide.experience}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-md text-light-tertiary">
                            {guide.availability}
                          </span>
                          <span className="font-mono text-mono-md text-light-primary tabular-nums">
                            ${guide.ratePerDay} / day
                          </span>
                        </div>
                      </div>

                      <footer className="grid grid-cols-2 gap-3">
                        <Link
                          href={`/tour-guides/${guide.id}`}
                          className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                        >
                          <span>View Profile</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleBookGuide(guide)}
                          className={
                            isBooked
                              ? 'inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                              : 'inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity'
                          }
                        >
                          <span>{isBooked ? 'Booked ✓' : 'Book Guide'}</span>
                        </button>
                      </footer>
                    </article>
                  );
                })}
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
