'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { INITIAL_TRIP_CART_ITEMS, TripCartBookingItem } from '@/data/landingData';
import {
  AUTH_CHANGE_EVENT,
  AuthUser,
  CART_CHANGE_EVENT,
  getStoredAuthUser,
  getStoredTripCart,
  removeTripCartItem,
  restoreDefaultTripCart,
} from '@/lib/tripStore';

function CartThumbnail({
  src,
  alt,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="w-24 h-20 sm:w-28 sm:h-20 rounded-lg bg-light-primary-container text-light-on-primary-container border border-warm-sand-border flex items-center justify-center font-title font-semibold text-title-md shrink-0">
        {fallbackTitle
          .split(' ')
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase() ?? '')
          .join('')}
      </div>
    );
  }

  return (
    <div className="relative w-24 h-20 sm:w-28 sm:h-20 rounded-lg overflow-hidden bg-light-surface-container-low border border-warm-sand-border/60 shrink-0">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="112px"
        onError={() => setHasError(true)}
        className="object-cover"
      />
    </div>
  );
}

export default function TripCartClient() {
  const router = useRouter();
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [cartItems, setCartItems] = useState<TripCartBookingItem[]>(INITIAL_TRIP_CART_ITEMS);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [travelerName, setTravelerName] = useState('Clara Lindqvist');
  const [travelerEmail, setTravelerEmail] = useState('clara.lindqvist@example.com');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const syncStore = () => {
      setCartItems(getStoredTripCart());
      const storedUser = getStoredAuthUser();
      setAuthUser(storedUser);
      if (storedUser) {
        setTravelerName(storedUser.name);
        setTravelerEmail(storedUser.email);
      }
      setHydrated(true);
    };

    syncStore();
    window.addEventListener(AUTH_CHANGE_EVENT, syncStore);
    window.addEventListener(CART_CHANGE_EVENT, syncStore);
    window.addEventListener('storage', syncStore);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncStore);
      window.removeEventListener(CART_CHANGE_EVENT, syncStore);
      window.removeEventListener('storage', syncStore);
    };
  }, []);

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
  }, [cartItems]);

  const serviceFee = useMemo(() => {
    if (subtotal === 0) return 0;
    if (subtotal === 2450) return 145;
    return Math.round(subtotal * 0.059);
  }, [subtotal]);

  const totalUsd = subtotal + serviceFee;

  const removeItem = (id: string) => {
    setCartItems(removeTripCartItem(id));
  };

  const restoreSampleCart = () => {
    setCartItems(restoreDefaultTripCart());
    setFormError(null);
  };

  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setFormError('Please add at least one booking before confirming.');
      return;
    }
    if (!authUser) {
      setFormError('Please sign in first to confirm and pay for your booking.');
      return;
    }
    if (!travelerName.trim() || !travelerEmail.trim() || !travelerEmail.includes('@')) {
      setFormError('Please enter a valid lead traveler name and email address.');
      return;
    }
    setFormError(null);
    const params = new URLSearchParams({
      ref: 'PE-2027-8841',
      name: travelerName.trim(),
      total: String(totalUsd),
      items: cartItems.map((item) => item.id).join(','),
    });
    router.push(`/booking-confirmation?${params.toString()}`);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-light-surface">
        {/* Warm Sand Summary Header */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-12 md:py-14">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-secondary-container">
                Trip Summary • Jan 14 – Jan 26, 2027 • 2 Travelers
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                My Trip Cart
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Review your selected Sri Lankan stays, licensed tour guide, private vehicle, and
                wildlife safaris in one unified booking.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md shrink-0">
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                verified_user
              </span>
              <span>Free 7-Day Cancellation</span>
            </div>
          </div>
        </section>

        {/* Cart Items & Booking Summary */}
        <section className="py-12 md:py-14">
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Selected Bookings */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Selected Bookings ({cartItems.length})
                </h2>
                <Link
                  href="/safari-activities"
                  className="font-label text-label-md text-light-on-secondary-container hover:text-light-primary hover:underline transition-colors"
                >
                  + Add More Experiences
                </Link>
              </div>

              {cartItems.length === 0 ? (
                <div className="rounded-xl border border-warm-sand-border bg-light-surface-container-low p-10 text-center flex flex-col items-center gap-4">
                  <span
                    className="material-symbols-outlined text-display-sm text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    shopping_bag
                  </span>
                  <div className="flex flex-col gap-1 max-w-md">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      Your trip cart is empty
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Explore Sri Lankan hotels, tour guides, private vehicles, or wildlife safaris,
                      or restore your 12-day Classic Loop itinerary items.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={restoreSampleCart}
                      className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
                    >
                      Restore 4 Sample Bookings
                    </button>
                    <Link
                      href="/explore-destinations"
                      className="px-5 py-2.5 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-md text-light-on-surface hover:border-light-primary"
                    >
                      Explore Destinations
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {cartItems.map((item) => (
                    <article
                      key={item.id}
                      className="bg-light-surface rounded-xl border border-warm-sand-border p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-light-primary/50 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-4">
                        <CartThumbnail
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.title}
                        />
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={
                                item.categoryTone === 'teal'
                                  ? 'px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm'
                                  : 'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm'
                              }
                            >
                              {item.category}
                            </span>
                            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                              {item.dateMeta}
                            </span>
                          </div>
                          <Link
                            href={item.href}
                            className="font-title text-title-lg text-light-on-surface hover:text-light-primary transition-colors"
                          >
                            {item.title}
                          </Link>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5 pl-28 sm:pl-0 shrink-0">
                        <span className="font-mono text-title-lg font-semibold text-light-primary tabular-nums">
                          ${item.price.toLocaleString()}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-error transition-colors"
                        >
                          <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                            delete
                          </span>
                          <span>Remove</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Booking & Payment Summary */}
            <aside className="lg:col-span-4 bg-light-surface-dim rounded-xl border border-warm-sand-border p-6 shadow-sm sticky top-24 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Booking &amp; Payment Summary
                </h2>
                {hydrated && authUser && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Signed In</span>
                  </span>
                )}
              </div>

              {hydrated && !authUser && (
                <div className="rounded-xl border border-light-secondary/40 bg-light-secondary-container/50 p-3.5 flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-secondary-container shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">
                      Sign in required to confirm
                    </span>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Sign in to verify your traveler account and unlock booking confirmation.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleConfirmBooking} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Lead Traveler Name
                  </span>
                  <input
                    type="text"
                    value={travelerName}
                    onChange={(e) => setTravelerName(e.target.value)}
                    placeholder="Full name as on passport"
                    className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Confirmation Email
                  </span>
                  <input
                    type="email"
                    value={travelerEmail}
                    onChange={(e) => setTravelerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-lg border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>

                <div className="border-t border-warm-sand-border pt-4 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-body-md">
                    <span className="text-light-on-surface-variant">Trip Subtotal</span>
                    <span className="font-mono text-light-on-surface tabular-nums">
                      ${subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-md">
                    <span className="text-light-on-surface-variant">
                      SLTDA Taxes &amp; Service Fee
                    </span>
                    <span className="font-mono text-light-on-surface tabular-nums">
                      ${serviceFee.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="border-t border-warm-sand-border pt-4 flex items-baseline justify-between">
                  <span className="font-title text-title-md text-light-on-surface">Total (USD)</span>
                  <span className="font-mono text-display-sm font-bold text-light-primary tabular-nums">
                    ${totalUsd.toLocaleString()}
                  </span>
                </div>

                {formError && (
                  <p role="alert" className="font-body text-body-sm text-error">
                    {formError}
                  </p>
                )}

                {!authUser ? (
                  <Link
                    href="/sign-in?redirect=/trip-cart"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      login
                    </span>
                    <span>Sign In to Confirm Booking</span>
                  </Link>
                ) : (
                  <button
                    type="submit"
                    disabled={cartItems.length === 0}
                    className="w-full py-3.5 px-6 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity disabled:opacity-50"
                  >
                    Confirm &amp; Pay ${totalUsd.toLocaleString()}
                  </button>
                )}
              </form>

              <p className="text-center font-body text-label-sm text-light-on-surface-variant text-pretty">
                Protected by Pearl Explorer Traveler Guarantee • Visa, Mastercard &amp; Apple Pay
              </p>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
