'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

interface ConfirmedComponent {
  id: string;
  title: string;
  meta: string;
  price: number;
}

const DEFAULT_CONFIRMED_COMPONENTS: ConfirmedComponent[] = [
  {
    id: 'cart-cape-weligama',
    title: 'Cape Weligama Cliff Villas',
    meta: 'Jan 18 – Jan 21 (3 nights) • Ocean Cliff Villa',
    price: 960,
  },
  {
    id: 'cart-rohan-perera',
    title: 'Rohan Perera — Licensed Tour Guide',
    meta: 'Jan 14 – Jan 21 (8 days) • WhatsApp: +94 77 456 7890',
    price: 520,
  },
  {
    id: 'cart-toyota-prado',
    title: 'Toyota Prado / Hybrid SUV + Chauffeur',
    meta: 'Jan 14 – Jan 26 (12 days) • CMB Airport Pickup Included',
    price: 780,
  },
  {
    id: 'cart-yala-safari',
    title: 'Yala Block 1 Dawn Leopard Safari',
    meta: 'Jan 22 • 05:30 AM Gate Entry • 2 Guests',
    price: 190,
  },
];

export default function BookingConfirmationClient() {
  const searchParams = useSearchParams();
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const bookingRef = searchParams.get('ref') || 'PE-2027-8841';
  const travelerName = searchParams.get('name') || 'Clara Lindqvist';
  const totalParam = searchParams.get('total');
  const itemsParam = searchParams.get('items');

  const confirmedItems = useMemo(() => {
    if (!itemsParam) return DEFAULT_CONFIRMED_COMPONENTS;
    const allowedIds = new Set(itemsParam.split(',').filter(Boolean));
    const filtered = DEFAULT_CONFIRMED_COMPONENTS.filter((item) => allowedIds.has(item.id));
    return filtered.length > 0 ? filtered : DEFAULT_CONFIRMED_COMPONENTS;
  }, [itemsParam]);

  const totalPaid = useMemo(() => {
    const parsed = totalParam ? Number(totalParam) : NaN;
    if (!Number.isNaN(parsed) && parsed > 0) return parsed;
    return 2595;
  }, [totalParam]);

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-light-surface-dim py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-3xl mx-auto bg-light-surface rounded-2xl border border-warm-sand-border shadow-sm p-6 sm:p-10 flex flex-col gap-7">
          {/* Top Confirmation Row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-tertiary">
                  Payment Confirmed • Instant E-Voucher
                </span>
                <h1 className="font-display text-display-md-mobile md:text-display-sm text-light-on-surface">
                  Your Sri Lanka Trip is Booked!
                </h1>
              </div>
            </div>

            <div className="sm:text-right shrink-0 pl-16 sm:pl-0">
              <span className="block font-label text-label-sm text-light-on-surface-variant">
                Booking Reference
              </span>
              <span className="font-mono text-title-lg font-semibold text-light-primary tabular-nums">
                #{bookingRef}
              </span>
            </div>
          </div>

          {/* Lead Traveler Strip */}
          <div className="rounded-xl bg-light-surface-dim border border-warm-sand-border/80 px-5 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <span className="block font-label text-label-sm text-light-on-surface-variant">
                Lead Traveler
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                {travelerName} (2 Guests)
              </span>
            </div>
            <div>
              <span className="block font-label text-label-sm text-light-on-surface-variant">
                Travel Dates
              </span>
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                Jan 14 – Jan 26, 2027
              </span>
            </div>
            <div>
              <span className="block font-label text-label-sm text-light-on-surface-variant">
                Total Paid (USD)
              </span>
              <span className="font-mono text-title-lg font-bold text-light-primary tabular-nums">
                ${totalPaid.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Confirmed Itinerary Components */}
          <div className="flex flex-col gap-3">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Confirmed Itinerary Components
            </h2>

            <div className="rounded-xl border border-warm-sand-border bg-light-surface divide-y divide-warm-sand-border">
              {confirmedItems.map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-4 flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {item.meta}
                    </span>
                  </div>
                  <span className="font-mono text-title-md font-semibold text-light-primary tabular-nums shrink-0">
                    ${item.price.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Links & Actions */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-warm-sand-border/70">
            <Link
              href="/#journey-modules"
              className="font-label text-label-md text-light-on-secondary-container hover:text-light-primary hover:underline transition-colors"
            >
              Read Sri Lanka Visa &amp; Arrival Guide →
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/tour-guides/rohan"
                className="px-5 py-2.5 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors"
              >
                Message Your Guide
              </Link>
              <Link
                href="/trip-planner"
                className="px-5 py-2.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-95 transition-opacity"
              >
                Open Traveler Dashboard
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
