'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { HOTELS } from '@/data/landingData';

export default function HotelsSection() {
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [stayTypeFilter, setStayTypeFilter] = useState('All Stay Types');
  const [priceFilter, setPriceFilter] = useState('Any Price / Night');
  const [ratingFilter, setRatingFilter] = useState('4.5+ Star Rating');
  const [stayDates, setStayDates] = useState('Jan 18 – Jan 21');
  const [bookedHotelId, setBookedHotelId] = useState<string | null>(null);

  const filteredHotels = useMemo(() => {
    return HOTELS.filter((hotel) => {
      if (locationFilter !== 'All Locations' && hotel.locationGroup !== locationFilter) {
        return false;
      }
      if (stayTypeFilter !== 'All Stay Types' && hotel.stayType !== stayTypeFilter) {
        return false;
      }
      if (priceFilter === 'Under $120 / night' && hotel.pricePerNight >= 120) {
        return false;
      }
      if (
        priceFilter === '$120 – $250 / night' &&
        (hotel.pricePerNight < 120 || hotel.pricePerNight > 250)
      ) {
        return false;
      }
      if (priceFilter === '$250+ / night' && hotel.pricePerNight <= 250) {
        return false;
      }
      if (ratingFilter === '4.8+ Exceptional' && hotel.rating < 4.8) {
        return false;
      }
      return true;
    });
  }, [locationFilter, stayTypeFilter, priceFilter, ratingFilter]);

  return (
    <section id="hotels" className="py-16 md:py-20 bg-light-surface-dim border-y border-warm-sand-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Handpicked Hotels &amp; Eco-Resorts
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Filter by location, accommodation type, price, or guest rating with instant
              confirmation.
            </p>
          </div>
          <Link
            href="/hotels"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-secondary-container hover:text-light-primary transition-colors self-start md:self-auto"
          >
            <span>Explore all {HOTELS.length} stays</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Hotel Filters Bar */}
        <div className="bg-light-surface rounded-lg border border-warm-sand-border p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
          <select
            aria-label="Filter by location"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="rounded-md border border-warm-sand-border bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          >
            <option>All Locations</option>
            <option>Weligama &amp; Galle</option>
            <option>Ella Highlands</option>
            <option>Sigiriya &amp; Kandy</option>
            <option>Yala &amp; South Coast</option>
          </select>
          <select
            aria-label="Filter by accommodation type"
            value={stayTypeFilter}
            onChange={(e) => setStayTypeFilter(e.target.value)}
            className="rounded-md border border-warm-sand-border bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          >
            <option>All Stay Types</option>
            <option>Luxury Beach Resort</option>
            <option>Boutique Eco-Lodge</option>
            <option>Heritage Manor</option>
            <option>Luxury Eco-Resort</option>
            <option>Safari Tented Camp</option>
          </select>
          <select
            aria-label="Filter by price"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="rounded-md border border-warm-sand-border bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          >
            <option>Any Price / Night</option>
            <option>Under $120 / night</option>
            <option>$120 – $250 / night</option>
            <option>$250+ / night</option>
          </select>
          <select
            aria-label="Filter by rating"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="rounded-md border border-warm-sand-border bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          >
            <option>4.5+ Star Rating</option>
            <option>4.8+ Exceptional</option>
          </select>
          <input
            type="text"
            value={stayDates}
            onChange={(e) => setStayDates(e.target.value)}
            aria-label="Check-in and Check-out dates"
            className="rounded-md border border-warm-sand-border bg-light-surface px-3 py-2 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          />
        </div>

        {filteredHotels.length === 0 ? (
          <div className="bg-light-surface rounded-lg border border-warm-sand-border p-8 text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-lg text-light-on-surface">
              No stays match the selected filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setLocationFilter('All Locations');
                setStayTypeFilter('All Stay Types');
                setPriceFilter('Any Price / Night');
                setRatingFilter('4.5+ Star Rating');
              }}
              className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {filteredHotels.slice(0, 3).map((hotel) => {
              const isBooked = bookedHotelId === hotel.id;
              return (
                <article
                  key={hotel.id}
                  className="h-full bg-light-surface rounded-lg border border-warm-sand-border shadow-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={hotel.image}
                        alt={hotel.imageAlt}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span
                          className={
                            hotel.labelTone === 'tertiary'
                              ? 'font-label text-label-sm text-light-tertiary'
                              : 'font-label text-label-sm text-light-on-secondary-container'
                          }
                        >
                          {hotel.label}
                        </span>
                        <span className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface tabular-nums">
                          <span
                            className="material-symbols-outlined icon-filled text-title-sm text-warning"
                            aria-hidden="true"
                          >
                            star
                          </span>{' '}
                          {hotel.rating.toFixed(1)}
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {hotel.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {hotel.amenities}
                      </p>
                    </div>
                  </div>
                  <footer className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-warm-sand-border/60 mt-2">
                    <div>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        ${hotel.pricePerNight}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {' '}
                        / night
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookedHotelId(hotel.id)}
                      className={
                        isBooked
                          ? 'px-5 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                          : 'px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity'
                      }
                    >
                      <span>{isBooked ? 'Added to Trip' : 'Book Now'}</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
