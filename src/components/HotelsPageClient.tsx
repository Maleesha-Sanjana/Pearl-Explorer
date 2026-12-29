'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { HOTELS, HotelItem } from '@/data/landingData';
import { CART_CHANGE_EVENT, getStoredTripCart, toggleTripCartItem } from '@/lib/tripStore';

export default function HotelsPageClient() {
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [stayTypeFilter, setStayTypeFilter] = useState('All Stay Types');
  const [priceFilter, setPriceFilter] = useState('Any Price / Night');
  const [ratingFilter, setRatingFilter] = useState('4.5+ Star Rating');
  const [stayDates, setStayDates] = useState('Jan 18 – Jan 21');
  const [bookedHotelIds, setBookedHotelIds] = useState<string[]>([]);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const getCartId = (hotelId: string) =>
    hotelId === 'cape-weligama' ? 'cart-cape-weligama' : `hotel-${hotelId}`;

  useEffect(() => {
    const syncFromCart = () => {
      const cartIds = new Set(getStoredTripCart().map((entry) => entry.id));
      setBookedHotelIds(
        HOTELS.filter((h) => cartIds.has(getCartId(h.id))).map((h) => h.id),
      );
    };
    syncFromCart();
    window.addEventListener(CART_CHANGE_EVENT, syncFromCart);
    return () => window.removeEventListener(CART_CHANGE_EVENT, syncFromCart);
  }, []);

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

  const toggleBookHotel = (hotel: HotelItem) => {
    const updated = toggleTripCartItem({
      id: getCartId(hotel.id),
      category: 'Hotel Stay',
      categoryTone: 'amber',
      dateMeta: `${stayDates} (3 nights)`,
      title: hotel.name,
      subtitle: `${hotel.stayType} • ${hotel.amenities}`,
      price: hotel.pricePerNight * 3,
      image: hotel.image,
      imageAlt: hotel.imageAlt,
      href: '/hotels',
    });
    const cartIds = new Set(updated.map((entry) => entry.id));
    setBookedHotelIds(HOTELS.filter((h) => cartIds.has(getCartId(h.id))).map((h) => h.id));
  };

  const resetFilters = () => {
    setLocationFilter('All Locations');
    setStayTypeFilter('All Stay Types');
    setPriceFilter('Any Price / Night');
    setRatingFilter('4.5+ Star Rating');
  };

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Header & Filter Bar */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-on-secondary-container">
                Verified Boutique Stays
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Hotels &amp; Eco-Resorts
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Compare cliffside villas, misty tea sanctuaries, and colonial heritage manors with
                instant confirmation.
              </p>
            </div>

            <div className="bg-light-surface rounded-xl border border-warm-sand-border p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
              <select
                aria-label="Filter by location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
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
                className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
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
                className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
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
                className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>4.5+ Star Rating</option>
                <option>4.8+ Exceptional</option>
              </select>

              <input
                type="text"
                value={stayDates}
                onChange={(e) => setStayDates(e.target.value)}
                aria-label="Check-in and Check-out dates"
                className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Hotels Grid */}
        <section className="py-14 md:py-16 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Showing {filteredHotels.length} verified stay
                {filteredHotels.length === 1 ? '' : 's'} across Sri Lanka
              </p>
              <Link
                href="/trip-planner"
                className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline"
              >
                <span>Pair stays with Trip Planner</span>
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            {filteredHotels.length === 0 ? (
              <div className="bg-light-surface-container-low rounded-xl border border-warm-sand-border p-10 text-center flex flex-col items-center gap-3">
                <p className="font-body text-body-lg text-light-on-surface">
                  No stays match the selected filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {filteredHotels.map((hotel) => {
                  const isBooked = bookedHotelIds.includes(hotel.id);
                  return (
                    <article
                      key={hotel.id}
                      className="h-full bg-light-surface rounded-xl border border-warm-sand-border shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform duration-surface-enter"
                    >
                      <div>
                        <div className="relative aspect-video overflow-hidden bg-light-surface-container-low">
                          <Image
                            src={hotel.image}
                            alt={hotel.imageAlt}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-6 flex flex-col gap-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={
                                hotel.labelTone === 'tertiary'
                                  ? 'font-label text-label-sm text-light-tertiary'
                                  : 'font-label text-label-sm text-light-on-secondary-container'
                              }
                            >
                              {hotel.label}
                            </span>
                            <span className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface tabular-nums shrink-0">
                              <span
                                className="material-symbols-outlined icon-filled text-title-sm text-warning"
                                aria-hidden="true"
                              >
                                star
                              </span>{' '}
                              {hotel.rating.toFixed(1)}
                            </span>
                          </div>
                          <h2 className="font-title text-title-lg text-light-on-surface">
                            {hotel.name}
                          </h2>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {hotel.amenities}
                          </p>
                        </div>
                      </div>
                      <footer className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-warm-sand-border/60 mt-2">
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
                          onClick={() => toggleBookHotel(hotel)}
                          className={
                            isBooked
                              ? 'px-5 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                              : 'px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity'
                          }
                        >
                          <span>{isBooked ? 'Added to Trip ✓' : 'Book Now'}</span>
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
