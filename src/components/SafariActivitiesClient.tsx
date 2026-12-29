'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import {
  SAFARI_ACTIVITIES,
  SAFARI_SEASONAL_TIPS,
  SafariActivityCategory,
  SafariActivityItem,
} from '@/data/landingData';
import { CART_CHANGE_EVENT, getStoredTripCart, toggleTripCartItem } from '@/lib/tripStore';

const CATEGORIES: SafariActivityCategory[] = [
  'All Adventures',
  'Wildlife Safaris',
  'Ocean & Reef',
  'Highlands & Waterfalls',
  'Culture & Workshops',
];

export default function SafariActivitiesClient() {
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<SafariActivityCategory>('All Adventures');
  const [bookedIds, setBookedIds] = useState<string[]>([]);

  const getCartId = (activityId: string) =>
    activityId === 'yala-leopard-safari' ? 'cart-yala-safari' : `safari-${activityId}`;

  useEffect(() => {
    const syncFromCart = () => {
      const cartIds = new Set(getStoredTripCart().map((entry) => entry.id));
      setBookedIds(
        SAFARI_ACTIVITIES.filter((a) => cartIds.has(getCartId(a.id))).map((a) => a.id),
      );
    };
    syncFromCart();
    window.addEventListener(CART_CHANGE_EVENT, syncFromCart);
    return () => window.removeEventListener(CART_CHANGE_EVENT, syncFromCart);
  }, []);

  const filteredActivities = useMemo(() => {
    if (selectedCategory === 'All Adventures') return SAFARI_ACTIVITIES;
    return SAFARI_ACTIVITIES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const totalSelectedAmount = useMemo(() => {
    return SAFARI_ACTIVITIES.filter((a) => bookedIds.includes(a.id)).reduce(
      (sum, item) => sum + item.price,
      0,
    );
  }, [bookedIds]);

  const toggleBooked = (activity: SafariActivityItem) => {
    const updated = toggleTripCartItem({
      id: getCartId(activity.id),
      category: 'Safari & Activity',
      categoryTone: 'teal',
      dateMeta: `Jan 22 • ${activity.meta}`,
      title: `${activity.title} (2 Guests)`,
      subtitle: `${activity.includes} • $${activity.price} / guest`,
      price: activity.price * 2,
      image: activity.image ?? '/images/activities/yala-leopard-safari.jpg',
      imageAlt: activity.imageAlt ?? activity.title,
      href: '/safari-activities',
    });
    const cartIds = new Set(updated.map((entry) => entry.id));
    setBookedIds(SAFARI_ACTIVITIES.filter((a) => cartIds.has(getCartId(a.id))).map((a) => a.id));
  };

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            <div className="max-w-2xl flex flex-col gap-2.5">
              <span className="font-label text-label-md text-light-tertiary">
                Wildlife, Ocean &amp; Highlands
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Safari &amp; Outdoor Adventures
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Book ethical 4x4 national park safaris, whale watching cruises, waterfall treks, and
                cultural workshops.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Filter safaris and activities"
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

        {/* Activities Grid */}
        <section className="py-12 md:py-16 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            {bookedIds.length > 0 && (
              <div className="rounded-xl border border-light-tertiary/40 bg-light-tertiary-container/40 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="font-body text-body-md text-light-on-surface">
                  <strong className="font-semibold">{bookedIds.length}</strong> experience
                  {bookedIds.length === 1 ? '' : 's'} reserved •{' '}
                  <span className="font-mono font-semibold text-light-primary tabular-nums">
                    ${totalSelectedAmount}
                  </span>{' '}
                  per traveler estimate
                </p>
                <Link
                  href="/trip-planner"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline"
                >
                  <span>Include in Trip Planner</span>
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredActivities.map((activity) => {
                const isBooked = bookedIds.includes(activity.id);
                const iconClass =
                  activity.iconTone === 'amber'
                    ? 'w-11 h-11 rounded-full bg-light-primary-container text-light-on-primary-container inline-flex items-center justify-center'
                    : activity.iconTone === 'secondary'
                      ? 'w-11 h-11 rounded-full bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center'
                      : 'w-11 h-11 rounded-full bg-light-tertiary-container text-light-on-tertiary-container inline-flex items-center justify-center';

                return (
                  <article
                    key={activity.id}
                    className="h-full bg-light-surface rounded-xl border border-warm-sand-border shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform duration-surface-enter"
                  >
                    <div>
                      {activity.image ? (
                        <div className="relative aspect-video overflow-hidden bg-light-surface-container-low">
                          <Image
                            src={activity.image}
                            alt={activity.imageAlt ?? activity.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="px-6 pt-6 pb-0">
                          <span className={iconClass}>
                            <span
                              className="material-symbols-outlined text-title-lg"
                              aria-hidden="true"
                            >
                              {activity.icon ?? 'explore'}
                            </span>
                          </span>
                        </div>
                      )}

                      <div className="p-6 flex flex-col gap-2">
                        <span className="font-label text-label-sm text-light-tertiary">
                          {activity.meta}
                        </span>
                        <h2 className="font-title text-title-lg text-light-on-surface">
                          {activity.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                          {activity.description}
                        </p>
                        <p className="font-body text-label-sm text-light-on-surface-variant/90 pt-1">
                          {activity.includes}
                        </p>
                      </div>
                    </div>

                    <footer className="px-6 pb-6 pt-3 flex items-center justify-between gap-2 border-t border-warm-sand-border/60 mt-2">
                      <div>
                        <span className="font-mono text-mono-md text-light-primary tabular-nums">
                          ${activity.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBooked(activity)}
                        className={
                          isBooked
                            ? 'px-5 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                            : 'px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity'
                        }
                      >
                        <span>{isBooked ? 'Booked ✓' : 'Book'}</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Seasonal Wildlife Calendar & Ethical Charter */}
        <section className="py-12 md:py-14 bg-light-surface-container-low border-t border-warm-sand-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-md text-light-on-secondary-container">
                  When to Visit Each Coast &amp; Park
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface mt-1">
                  Sri Lanka Monsoon-Smart Wildlife Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAiChatOpen(true)}
                className="px-4 py-2 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-md text-light-primary hover:border-light-primary transition-colors"
              >
                Ask AI for Your Dates
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SAFARI_SEASONAL_TIPS.map((tip) => (
                <div
                  key={tip.season}
                  className="bg-light-surface rounded-xl border border-warm-sand-border p-5 shadow-sm flex flex-col gap-2"
                >
                  <span className="self-start px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                    {tip.badge}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface">{tip.season}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {tip.highlights}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
