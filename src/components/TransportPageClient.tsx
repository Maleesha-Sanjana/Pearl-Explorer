'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import {
  AIRPORT_TRANSFER_ROUTES,
  TRANSPORT_GUARANTEES,
  TRANSPORT_OPTIONS,
  TransportCategory,
  TransportOptionItem,
} from '@/data/landingData';
import { CART_CHANGE_EVENT, getStoredTripCart, toggleTripCartItem } from '@/lib/tripStore';

const CATEGORIES: TransportCategory[] = [
  'All Fleet & Transfers',
  'Private Vehicles',
  'Airport Transfers',
  'Scenic Rail & Tuk-Tuk',
  'Chauffeur Packages',
];

export default function TransportPageClient() {
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<TransportCategory>('All Fleet & Transfers');
  const [bookedIds, setBookedIds] = useState<string[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState(AIRPORT_TRANSFER_ROUTES[0].id);
  const [vehicleClass, setVehicleClass] = useState<'sedan' | 'van'>('sedan');
  const [pickupDate, setPickupDate] = useState('Jan 14, 2027');
  const [transferReserved, setTransferReserved] = useState<string | null>(null);

  const getCartId = (transportId: string) =>
    transportId === 'toyota-prado-suv' ? 'cart-toyota-prado' : `transport-${transportId}`;

  useEffect(() => {
    const syncFromCart = () => {
      const cartIds = new Set(getStoredTripCart().map((entry) => entry.id));
      setBookedIds(
        TRANSPORT_OPTIONS.filter((t) => cartIds.has(getCartId(t.id))).map((t) => t.id),
      );
    };
    syncFromCart();
    window.addEventListener(CART_CHANGE_EVENT, syncFromCart);
    return () => window.removeEventListener(CART_CHANGE_EVENT, syncFromCart);
  }, []);

  const filteredOptions = useMemo(() => {
    if (selectedCategory === 'All Fleet & Transfers') return TRANSPORT_OPTIONS;
    return TRANSPORT_OPTIONS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeRoute = useMemo(() => {
    return (
      AIRPORT_TRANSFER_ROUTES.find((route) => route.id === selectedRouteId) ??
      AIRPORT_TRANSFER_ROUTES[0]
    );
  }, [selectedRouteId]);

  const estimatedFare = vehicleClass === 'sedan' ? activeRoute.sedanFare : activeRoute.vanFare;

  const toggleBooked = (item: TransportOptionItem) => {
    const numericRate = Number(item.priceLabel.replace(/[^0-9]/g, '')) || 65;
    const estimatedPrice = item.priceUnit.includes('day') ? numericRate * 12 : numericRate;
    const updated = toggleTripCartItem({
      id: getCartId(item.id),
      category: 'Private Transport',
      categoryTone: 'amber',
      dateMeta: item.priceUnit.includes('day') ? 'Jan 14 – Jan 26 (12 days)' : pickupDate,
      title: item.title,
      subtitle: `${item.description} • ${item.priceLabel}${item.priceUnit}`,
      price: estimatedPrice,
      image: item.image ?? '/images/transport/coastal-suv.jpg',
      imageAlt: item.imageAlt ?? item.title,
      href: '/transport',
    });
    const cartIds = new Set(updated.map((entry) => entry.id));
    setBookedIds(TRANSPORT_OPTIONS.filter((t) => cartIds.has(getCartId(t.id))).map((t) => t.id));
  };

  const handleReserveTransfer = () => {
    const key = `${activeRoute.id}:${vehicleClass}`;
    setTransferReserved((prev) => (prev === key ? null : key));
  };

  const isCurrentRouteReserved = transferReserved === `${activeRoute.id}:${vehicleClass}`;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            <div className="max-w-2xl flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-on-secondary-container">
                Island-Wide Fleet • Fuel &amp; Tolls Included
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Cars, Vans &amp; Airport Transfers
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Travel comfortably across Sri Lanka with insured A/C vehicles and English-speaking
                chauffeur-guides.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Filter transport options"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={
                      active
                        ? 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors'
                        : 'px-4 py-2 rounded-full bg-light-surface border border-warm-sand-border text-light-on-surface-variant font-label text-label-md hover:border-light-primary hover:text-light-primary transition-colors'
                    }
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Fleet & Transport Cards */}
        <section className="py-12 md:py-16 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            {bookedIds.length > 0 && (
              <div className="rounded-xl border border-light-tertiary/40 bg-light-tertiary-container/40 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="font-body text-body-md text-light-on-surface">
                  <strong className="font-semibold">{bookedIds.length}</strong> transport option
                  {bookedIds.length === 1 ? '' : 's'} added to your Sri Lanka trip selection.
                </p>
                <Link
                  href="/trip-planner"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline"
                >
                  <span>Review in Trip Planner</span>
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredOptions.map((item) => {
                const isBooked = bookedIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="h-full bg-light-surface rounded-xl border border-warm-sand-border shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform duration-surface-enter"
                  >
                    <div>
                      {item.image ? (
                        <div className="relative aspect-video overflow-hidden bg-light-surface-container-low">
                          <Image
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="px-6 pt-6 pb-1">
                          <span
                            className={
                              item.iconTone === 'tertiary'
                                ? 'w-12 h-12 rounded-full bg-light-tertiary-container text-light-on-tertiary-container inline-flex items-center justify-center'
                                : 'w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container inline-flex items-center justify-center'
                            }
                          >
                            <span
                              className="material-symbols-outlined text-headline-sm"
                              aria-hidden="true"
                            >
                              {item.icon ?? 'directions_car'}
                            </span>
                          </span>
                        </div>
                      )}

                      <div className="p-6 flex flex-col gap-2">
                        <span
                          className={
                            item.eyebrowTone === 'tertiary'
                              ? 'font-label text-label-sm text-light-tertiary'
                              : 'font-label text-label-sm text-light-on-secondary-container'
                          }
                        >
                          {item.eyebrow}
                        </span>
                        <h2 className="font-title text-title-lg text-light-on-surface">
                          {item.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {item.specs.map((spec) => (
                            <span
                              key={spec}
                              className="px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-warm-sand-border/80 font-body text-label-sm text-light-on-surface-variant"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <footer className="px-6 pb-6 pt-3 flex items-center justify-between gap-2 border-t border-warm-sand-border/60 mt-2">
                      <div>
                        <span className="font-mono text-mono-md text-light-primary tabular-nums">
                          {item.priceLabel}
                        </span>
                        {item.priceUnit && (
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {' '}
                            {item.priceUnit}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBooked(item)}
                        className={
                          isBooked
                            ? 'px-4 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors shrink-0'
                            : 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity shrink-0'
                        }
                      >
                        <span>{isBooked ? 'Added ✓' : item.ctaLabel}</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive CMB Airport & City-to-City Route Fare Estimator */}
        <section className="py-12 md:py-16 bg-light-surface-container-low border-t border-warm-sand-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-light-surface rounded-xl border border-warm-sand-border p-6 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-secondary-container">
                  Instant Fixed Quote
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  CMB Airport &amp; Point-to-Point Transfer Calculator
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Check guaranteed door-to-door fares including Southern &amp; Central Expressway
                  tolls, parking, and A/C fuel.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Select Route
                  </span>
                  <select
                    aria-label="Select airport or intercity route"
                    value={selectedRouteId}
                    onChange={(e) => setSelectedRouteId(e.target.value)}
                    className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  >
                    {AIRPORT_TRANSFER_ROUTES.map((route) => (
                      <option key={route.id} value={route.id}>
                        {route.origin} → {route.destination}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Pickup Date
                  </span>
                  <input
                    type="text"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    aria-label="Pickup date"
                    className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Vehicle Class
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVehicleClass('sedan')}
                    className={
                      vehicleClass === 'sedan'
                        ? 'text-left p-4 rounded-xl border-2 border-light-primary bg-light-primary-container/25 transition-colors'
                        : 'text-left p-4 rounded-xl border border-warm-sand-border bg-light-surface hover:border-light-primary/60 transition-colors'
                    }
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-light-on-surface">
                        Hybrid Sedan / Prado SUV
                      </span>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        ${activeRoute.sedanFare}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      Up to 3 passengers • 3 large suitcases
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVehicleClass('van')}
                    className={
                      vehicleClass === 'van'
                        ? 'text-left p-4 rounded-xl border-2 border-light-primary bg-light-primary-container/25 transition-colors'
                        : 'text-left p-4 rounded-xl border border-warm-sand-border bg-light-surface hover:border-light-primary/60 transition-colors'
                    }
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-light-on-surface">
                        Toyota KDH High-Roof Van
                      </span>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        ${activeRoute.vanFare}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      Up to 8 passengers • Onboard Wi-Fi
                    </p>
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-light-surface-container-low border border-warm-sand-border p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <span className="block font-label text-label-sm text-light-on-surface-variant">
                      Estimated Distance
                    </span>
                    <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                      {activeRoute.distanceKm} km
                    </span>
                  </div>
                  <div>
                    <span className="block font-label text-label-sm text-light-on-surface-variant">
                      Travel Time
                    </span>
                    <span className="font-mono text-title-md text-light-on-surface">
                      {activeRoute.duration}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label text-label-sm text-light-on-surface-variant">
                      Route Corridor
                    </span>
                    <span className="font-body text-body-md text-light-tertiary font-medium">
                      {activeRoute.highwayNote}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 ml-auto">
                  <div className="text-right">
                    <span className="block font-label text-label-sm text-light-on-surface-variant">
                      All-In Fixed Fare
                    </span>
                    <span className="font-mono text-headline-md text-light-primary tabular-nums">
                      ${estimatedFare}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReserveTransfer}
                    className={
                      isCurrentRouteReserved
                        ? 'px-5 py-2.5 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                        : 'px-5 py-2.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-95 transition-opacity'
                    }
                  >
                    {isCurrentRouteReserved ? 'Transfer Reserved ✓' : 'Reserve Transfer'}
                  </button>
                </div>
              </div>
            </div>

            {/* Guarantees & Sri Lanka Road Insights */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {TRANSPORT_GUARANTEES.map((guarantee) => (
                <div
                  key={guarantee.title}
                  className="bg-light-surface rounded-xl border border-warm-sand-border p-5 shadow-sm flex items-start gap-4"
                >
                  <span className="w-11 h-11 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {guarantee.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {guarantee.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {guarantee.detail}
                    </p>
                  </div>
                </div>
              ))}

              <div className="rounded-xl border border-warm-sand-border bg-light-surface p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Need a multi-city driver + train hybrid loop?
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Let our AI Assistant build your exact km-by-km route and driver quote.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAiChatOpen(true)}
                  className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 shrink-0"
                >
                  Ask AI
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
