'use client';

import { useState } from 'react';
import { PLANNER_DESTINATIONS } from '@/data/landingData';

export default function TripPlannerSection() {
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([
    'Sigiriya',
    'Kandy',
    'Ella',
  ]);
  const [travelDates, setTravelDates] = useState('Jan 14 – Jan 24, 2027 (10 Days)');
  const [budget, setBudget] = useState('$1,200 – $2,000 (Comfort)');
  const [interests, setInterests] = useState('Wildlife Safaris, Tea Trails & Heritage');
  const [travelStyle, setTravelStyle] = useState('Balanced Pace (Private Driver)');
  const [includeHotelsTransport, setIncludeHotelsTransport] = useState(true);
  const [collaborateWithGuide, setCollaborateWithGuide] = useState(true);
  const [previewGenerated, setPreviewGenerated] = useState(false);

  const toggleDestination = (dest: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(dest) ? prev.filter((item) => item !== dest) : [...prev, dest]
    );
    setPreviewGenerated(false);
  };

  const routeSummary =
    selectedDestinations.length > 0
      ? `Colombo → ${selectedDestinations.join(' → ')}`
      : 'Colombo (Select stops to preview route)';

  const estimatedKm = selectedDestinations.length > 0 ? 118 + selectedDestinations.length * 100 : 0;

  return (
    <section id="trip-planner" className="py-16 md:py-20 bg-light-surface-dim border-y border-warm-sand-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-light-surface rounded-xl border border-warm-sand-border p-6 md:p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Your Journey, Your Way
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Build a custom day-by-day route across Sri Lanka, or pair up with a licensed local guide.
            </p>
          </div>

          {/* Select Destinations */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-label-md text-light-on-surface">
              1. Select Destinations
            </span>
            <div className="flex flex-wrap gap-2">
              {PLANNER_DESTINATIONS.map((dest) => {
                const isSelected = selectedDestinations.includes(dest);
                return (
                  <button
                    key={dest}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDestination(dest)}
                    className={
                      isSelected
                        ? 'px-3.5 py-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md transition-colors'
                        : 'px-3.5 py-1.5 rounded-full border border-warm-sand-border bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors'
                    }
                  >
                    {dest}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dates & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">2. Travel Dates</span>
              <input
                type="text"
                value={travelDates}
                onChange={(e) => setTravelDates(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                3. Travel Budget (USD)
              </span>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>$1,200 – $2,000 (Comfort)</option>
                <option>$2,000 – $3,500 (Boutique)</option>
                <option>$3,500+ (Luxury Private)</option>
              </select>
            </label>
          </div>

          {/* Interests & Travel Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                4. Interests &amp; Activities
              </span>
              <select
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Wildlife Safaris, Tea Trails &amp; Heritage</option>
                <option>Beaches, Surfing &amp; Whale Watching</option>
                <option>Cultural Festivals &amp; Local Cuisine</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                5. Travel Style
              </span>
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Balanced Pace (Private Driver)</option>
                <option>Slow &amp; Scenic (Rail + Boutique)</option>
                <option>Active Adventure</option>
              </select>
            </label>
          </div>

          {/* Add-ons & Guide Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <label className="flex items-center gap-3 p-3.5 rounded-lg border border-warm-sand-border bg-light-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={includeHotelsTransport}
                onChange={(e) => setIncludeHotelsTransport(e.target.checked)}
                className="rounded text-light-primary focus:ring-light-primary"
              />
              <div>
                <div className="font-title text-title-sm text-light-on-surface">
                  Include Hotels &amp; Transport
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Auto-match verified stays &amp; SUV
                </div>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3.5 rounded-lg border border-warm-sand-border bg-light-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={collaborateWithGuide}
                onChange={(e) => setCollaborateWithGuide(e.target.checked)}
                className="rounded text-light-on-secondary-container focus:ring-light-secondary"
              />
              <div>
                <div className="font-title text-title-sm text-light-on-surface">
                  Collaborate with Local Guide
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Co-edit itinerary or plan solo
                </div>
              </div>
            </label>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setPreviewGenerated(true)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                auto_awesome
              </span>
              <span>Create My Trip</span>
            </button>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Free itinerary preview • No upfront payment
            </span>
          </div>

          {previewGenerated && (
            <div className="rounded-lg border border-light-tertiary/30 bg-light-tertiary-container p-4 text-light-on-tertiary-container font-body text-body-sm">
              Draft route ready for <strong>{routeSummary}</strong> ({travelDates}, {budget}).
              {collaborateWithGuide
                ? ' Matched with licensed guides below for co-editing.'
                : ' Configured for solo self-guided travel.'}
            </div>
          )}
        </div>

        {/* Interactive Map Preview Card */}
        <div className="lg:col-span-5 bg-light-surface rounded-xl border border-warm-sand-border p-6 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-title text-title-lg text-light-on-surface">Live Route Preview</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">{routeSummary}</p>
            </div>
            <span className="font-mono text-mono-md text-light-on-secondary-container tabular-nums shrink-0">
              {estimatedKm} km
            </span>
          </div>

          <div className="rounded-lg bg-light-secondary-container/40 border border-warm-sand-border p-5 flex items-center justify-center">
            <svg
              viewBox="0 0 260 340"
              className="w-full max-w-[230px] h-auto"
              aria-label="Sri Lanka route preview map"
            >
              <path
                d="M115,18 C135,18 148,38 156,62 C166,92 195,120 205,155 C215,190 214,238 188,278 C164,312 126,326 96,318 C72,310 56,282 52,248 C48,210 40,175 48,136 C56,96 76,55 95,28 C102,20 108,18 115,18 Z"
                fill="#F4EBDD"
                stroke="#1B8A83"
                strokeWidth="2.5"
              />
              <path
                d="M62,218 Q105,145 130,115 Q138,155 128,175 Q148,200 156,225"
                fill="none"
                stroke="#123B4A"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <circle cx="62" cy="218" r="6" fill="#123B4A" />
              <text x="20" y="222" fontSize="11" fontFamily="Commissioner" fill="#1F2933" fontWeight="600">
                Colombo
              </text>
              <circle
                cx="130"
                cy="115"
                r="6"
                fill={selectedDestinations.includes('Sigiriya') ? '#F26D1F' : '#1B8A83'}
              />
              <text x="140" y="118" fontSize="11" fontFamily="Commissioner" fill="#1F2933" fontWeight="600">
                Sigiriya
              </text>
              <circle
                cx="128"
                cy="175"
                r="6"
                fill={selectedDestinations.includes('Kandy') ? '#F26D1F' : '#1B8A83'}
              />
              <text x="82" y="175" fontSize="11" fontFamily="Commissioner" fill="#1F2933" fontWeight="600">
                Kandy
              </text>
              <circle
                cx="156"
                cy="225"
                r="7"
                fill={selectedDestinations.includes('Ella') ? '#245B45' : '#1B8A83'}
              />
              <text x="166" y="229" fontSize="11" fontFamily="Commissioner" fill="#1F2933" fontWeight="600">
                Ella
              </text>
            </svg>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-body-sm py-2 border-b border-warm-sand-border">
              <span className="font-body text-body-md text-light-on-surface">
                Day 1–3 • Sigiriya &amp; Dambulla
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                3h 40m drive
              </span>
            </div>
            <div className="flex items-center justify-between text-body-sm py-2 border-b border-warm-sand-border">
              <span className="font-body text-body-md text-light-on-surface">
                Day 4–6 • Kandy Cultural Capital
              </span>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                2h 30m drive
              </span>
            </div>
            <div className="flex items-center justify-between text-body-sm py-2">
              <span className="font-body text-body-md text-light-on-surface">
                Day 7–10 • Ella Tea Highlands
              </span>
              <span className="font-mono text-mono-md text-light-tertiary tabular-nums">
                Scenic Train
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
