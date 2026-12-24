'use client';

import Link from 'next/link';
import { FormEvent, useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import GuideAvatar from '@/components/GuideAvatar';
import Navbar from '@/components/Navbar';
import { TOUR_GUIDES, TourGuideItem } from '@/data/landingData';

export default function TourGuidesPageClient() {
  const [languageFilter, setLanguageFilter] = useState('All Languages');
  const [specialtyFilter, setSpecialtyFilter] = useState('All Specializations');
  const [availabilityFilter, setAvailabilityFilter] = useState('Available Any Date');
  const [appliedFilters, setAppliedFilters] = useState({
    language: 'All Languages',
    specialty: 'All Specializations',
    availability: 'Available Any Date',
  });
  const [selectedGuide, setSelectedGuide] = useState<TourGuideItem | null>(null);
  const [bookedGuideIds, setBookedGuideIds] = useState<string[]>([]);
  const [aiChatOpen, setAiChatOpen] = useState(false);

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

  const toggleBookGuide = (guideId: string) => {
    setBookedGuideIds((prev) =>
      prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [...prev, guideId]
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
                        <button
                          type="button"
                          onClick={() => setSelectedGuide(guide)}
                          className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                        >
                          <span>View Profile</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleBookGuide(guide.id)}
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

      {/* Guide Profile Modal */}
      {selectedGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedGuide.name} profile`}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface rounded-xl border border-warm-sand-border max-w-lg w-full p-6 shadow-md flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <GuideAvatar
                  src={selectedGuide.image}
                  alt={selectedGuide.imageAlt}
                  name={selectedGuide.name}
                  size={68}
                  className="w-16 h-16"
                />
                <div>
                  <span className="font-mono text-label-sm text-light-tertiary">
                    {selectedGuide.licenseId}
                  </span>
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    {selectedGuide.name}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-secondary-container">
                    {selectedGuide.specialty}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close guide profile"
                onClick={() => setSelectedGuide(null)}
                className="w-8 h-8 rounded-full border border-warm-sand-border flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              {selectedGuide.bio}
            </p>

            <div className="grid grid-cols-3 gap-3 rounded-lg bg-light-surface-container-low border border-warm-sand-border p-3.5 text-center">
              <div>
                <div className="font-label text-label-sm text-light-on-surface-variant">Rating</div>
                <div className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {selectedGuide.rating} ★
                </div>
              </div>
              <div>
                <div className="font-label text-label-sm text-light-on-surface-variant">Trips</div>
                <div className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {selectedGuide.tripsCount}
                </div>
              </div>
              <div>
                <div className="font-label text-label-sm text-light-on-surface-variant">Rate</div>
                <div className="font-mono text-mono-md text-light-primary tabular-nums">
                  ${selectedGuide.ratePerDay}/d
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <Link
                href="/trip-planner"
                className="px-5 py-2.5 rounded-full border border-warm-sand-border font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low"
              >
                Co-Create Itinerary
              </Link>
              <button
                type="button"
                onClick={() => {
                  toggleBookGuide(selectedGuide.id);
                  setSelectedGuide(null);
                }}
                className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
              >
                {bookedGuideIds.includes(selectedGuide.id) ? 'Booked ✓' : 'Book Guide'}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
