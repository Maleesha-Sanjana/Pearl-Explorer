'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { BRAND_LOGO_URL } from '@/data/landingData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-light-primary text-light-on-primary pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-light-on-primary/15">
        <div className="md:col-span-4 flex flex-col gap-4">
          <div className="inline-flex items-center self-start bg-light-surface px-3.5 py-2 rounded-lg">
            <Image
              src={BRAND_LOGO_URL}
              alt="Pearl Explorer — Travel Your Own"
              width={150}
              height={55}
              className="h-11 w-auto object-contain"
            />
          </div>
          <p className="font-body text-body-md text-light-on-primary/80 max-w-sm">
            Sri Lanka&apos;s all-in-one travel planning platform for international visitors —
            connecting destinations, licensed guides, stays, safaris, and private transport.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href="#top"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center hover:bg-light-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_camera
              </span>
            </a>
            <a
              href="#top"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center hover:bg-light-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                play_circle
              </span>
            </a>
            <a
              href="#top"
              aria-label="Support"
              className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center hover:bg-light-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                support_agent
              </span>
            </a>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-3">
          <h4 className="font-title text-title-sm text-light-on-primary">Explore</h4>
          <Link
            href="/explore-destinations"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Destinations
          </Link>
          <Link
            href="/trip-planner"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Trip Planner
          </Link>
          <Link
            href="/trip-cart"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            My Trip Cart
          </Link>
          <Link
            href="/tour-guides"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Tour Guides
          </Link>
          <Link
            href="/hotels"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Hotels &amp; Eco-Resorts
          </Link>
          <Link
            href="/safari-activities"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Safari &amp; Activities
          </Link>
          <Link
            href="/festivals"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Festivals
          </Link>
        </div>

        <div className="md:col-span-2 flex flex-col gap-3">
          <h4 className="font-title text-title-sm text-light-on-primary">Support</h4>
          <Link
            href="/#journey-modules"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Visa &amp; Travel Guide
          </Link>
          <Link
            href="/transport"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Airport Transfers &amp; Fleet
          </Link>
          <Link
            href="/sign-in"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            Traveler Sign In
          </Link>
          <a
            href="mailto:hello@ceylonexplorer.lk"
            className="font-body text-body-sm text-light-on-primary/80 hover:text-light-on-primary"
          >
            hello@ceylonexplorer.lk
          </a>
          <span className="font-mono text-body-sm text-light-on-primary/80 tabular-nums">
            +94 11 234 5678
          </span>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <h4 className="font-title text-title-sm text-light-on-primary">
            Seasonal Sri Lanka Dispatch
          </h4>
          <p className="font-body text-body-sm text-light-on-primary/80">
            Monthly monsoon guides, festival dates, and curated boutique stays.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 pt-1">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="Your email address"
              className="flex-1 rounded-full border border-light-on-primary/25 bg-light-on-primary/10 px-4 py-2.5 font-body text-body-md text-light-on-primary placeholder:text-light-on-primary/60 focus:outline-none focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-95 transition-opacity"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="font-body text-body-sm text-light-secondary">
              Subscribed to the monthly Sri Lanka dispatch!
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-light-on-primary/70">
        <span>© 2026 Ceylon Explorer (Pvt) Ltd. Colombo, Sri Lanka.</span>
        <span>SLTDA Licensed Travel Platform</span>
      </div>
    </footer>
  );
}
