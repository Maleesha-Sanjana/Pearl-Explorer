'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BRAND_LOGO_URL } from '@/data/landingData';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Explore Destinations', href: '/explore-destinations' },
  { label: 'Plan Your Trip', href: '/#trip-planner' },
  { label: 'Tour Guides', href: '/#tour-guides' },
  { label: 'Hotels', href: '/#hotels' },
  { label: 'Transport', href: '/#journey-modules' },
  { label: 'Safari & Activities', href: '/#journey-modules' },
  { label: 'Festivals', href: '/#journey-modules' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-warm-sand-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src={BRAND_LOGO_URL}
            alt="Pearl Explorer — Travel Your Own"
            width={160}
            height={59}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5">
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={
                  active
                    ? 'font-label text-label-md text-light-primary border-b-2 border-light-primary pb-0.5 transition-colors'
                    : 'font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors'
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/#trip-planner"
            aria-label="My Trip Cart"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary/30 font-label text-label-md hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span className="hidden sm:inline">My Trip</span>
            <span className="font-mono text-label-sm px-1.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary tabular-nums">
              4
            </span>
          </Link>
          <Link
            href="/#trip-planner"
            className="hidden sm:inline-flex font-label text-label-lg text-light-on-surface hover:text-light-primary px-2.5 py-2 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/#trip-planner"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
          >
            <span>Get Started</span>
          </Link>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-warm-sand-border text-light-on-surface"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-warm-sand-border bg-light-surface px-4 py-4">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const active = isRouteActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    active
                      ? 'font-label text-label-lg text-light-primary py-1'
                      : 'font-label text-label-lg text-light-on-surface py-1'
                  }
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/#trip-planner"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-on-secondary-container py-1"
            >
              Sign In
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
