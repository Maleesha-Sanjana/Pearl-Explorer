'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { HERO_IMAGE_URL } from '@/data/landingData';

interface HeroSectionProps {
  onSearch?: (query: string) => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {
  const [destination, setDestination] = useState('');
  const [travelDates, setTravelDates] = useState('Jan 14 – Jan 26, 2027');
  const [travelers, setTravelers] = useState('2 Travelers');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(destination.trim());
    }
    const target = document.getElementById('destinations');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-light-primary">
      <Image
        src={HERO_IMAGE_URL}
        alt="Collage of iconic Sri Lankan destinations including Sigiriya, Ella, Galle, and wildlife"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-light-primary/70 via-light-primary/45 to-light-primary/75" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-20 md:pt-24 md:pb-28 flex flex-col gap-10">
        <div className="max-w-3xl flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary/85 border border-light-on-primary/30 text-light-on-primary">
            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
              verified
            </span>
            <span className="font-label text-label-md">
              Sri Lanka Tourism Board Verified Platform
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
            Discover Sri Lanka, Your Way
          </h1>
          <p className="font-body text-body-lg text-light-on-primary max-w-2xl text-pretty">
            Plan your perfect Sri Lankan adventure. Explore breathtaking destinations, book trusted
            local guides, and create unforgettable travel experiences — all in one place.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#destinations"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              <span>Explore Sri Lanka</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <Link
              href="/trip-planner"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-dim transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                map
              </span>
              <span>Plan My Trip</span>
            </Link>
          </div>
        </div>

        {/* Hero Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="bg-light-surface rounded-xl p-4 md:p-5 shadow-md border border-warm-sand-border grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          <label className="md:col-span-5 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Destination</span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-3.5 text-light-on-secondary-container text-title-lg"
                aria-hidden="true"
              >
                location_on
              </span>
              <input
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  if (onSearch) onSearch(e.target.value);
                }}
                placeholder="Where in Sri Lanka? (Ella, Sigiriya, Galle...)"
                className="w-full rounded-md border border-warm-sand-border bg-light-surface pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </div>
          </label>
          <label className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Travel Dates</span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-3.5 text-light-on-secondary-container text-title-lg"
                aria-hidden="true"
              >
                calendar_month
              </span>
              <input
                type="text"
                value={travelDates}
                onChange={(e) => setTravelDates(e.target.value)}
                className="w-full rounded-md border border-warm-sand-border bg-light-surface pl-10 pr-4 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </div>
          </label>
          <label className="md:col-span-2 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Travelers</span>
            <select
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="w-full rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
            >
              <option>2 Travelers</option>
              <option>1 Solo Traveler</option>
              <option>4 Travelers (Family)</option>
              <option>6+ Group</option>
            </select>
          </label>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                search
              </span>
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
