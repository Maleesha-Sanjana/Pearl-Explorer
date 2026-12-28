'use client';

import Link from 'next/link';
import { FormEvent, useMemo, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import GuideAvatar from '@/components/GuideAvatar';
import Navbar from '@/components/Navbar';
import {
  CLASSIC_ITINERARY_BLOCKS,
  COLLABORATING_GUIDE,
  ItineraryBlock,
  TRIP_COST_ITEMS,
} from '@/data/tripPlannerData';

function getDayBadgeClasses(tone: ItineraryBlock['badgeTone']): string {
  switch (tone) {
    case 'tertiary':
      return 'bg-light-tertiary text-light-on-tertiary';
    case 'secondary':
      return 'bg-light-secondary text-white';
    case 'primary':
    default:
      return 'bg-light-primary text-light-on-primary';
  }
}

export default function TripPlannerPageClient() {
  const [aiOptimized, setAiOptimized] = useState(false);
  const [sharedWithGuide, setSharedWithGuide] = useState(false);
  const [includeGuide, setIncludeGuide] = useState(true);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const [guideMessage, setGuideMessage] = useState('');
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const totalEstimate = useMemo(() => {
    return TRIP_COST_ITEMS.reduce((sum, item) => {
      if (item.optional && !includeGuide) return sum;
      return sum + item.amount;
    }, 0);
  }, [includeGuide]);

  const handleSendMessage = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = guideMessage.trim();
    if (!trimmed) return;
    setSentMessages((prev) => [...prev, trimmed]);
    setGuideMessage('');
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-light-surface-dim/55">
        {/* Page Header */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-secondary-container">
              10-Day Sri Lanka Classic Loop • Jan 14 – Jan 24, 2027
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Your Personalized Trip Planner
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setAiOptimized((prev) => !prev)}
              className={
                aiOptimized
                  ? 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors shadow-sm'
                  : 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-secondary text-white font-label text-label-md hover:opacity-95 transition-opacity shadow-sm'
              }
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span>{aiOptimized ? 'AI Route Optimized ✓' : 'Optimize with AI'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSharedWithGuide(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-warm-sand-border bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                share
              </span>
              <span>{sharedWithGuide ? 'Shared with Rohan ✓' : 'Share with Guide'}</span>
            </button>
          </div>
        </section>

        {aiOptimized && (
          <div className="max-w-7xl mx-auto px-4 md:px-6 pb-6">
            <div className="rounded-xl border border-light-tertiary/30 bg-light-tertiary-container px-5 py-3.5 text-light-on-tertiary-container font-body text-body-sm flex flex-wrap items-center justify-between gap-3">
              <span>
                <strong>AI Route Optimization active:</strong> Dawn entry slots locked for Sigiriya
                (06:30 AM) and Yala Block 1 (05:45 AM), cutting peak midday transit by 55 minutes.
              </span>
              <button
                type="button"
                onClick={() => setAiChatOpen(true)}
                className="font-label text-label-md underline shrink-0"
              >
                Adjust with AI Assistant
              </button>
            </div>
          </div>
        )}

        {/* Main 2-Column Planner Layout */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Day-by-Day Itinerary Cards */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {CLASSIC_ITINERARY_BLOCKS.map((block) => (
              <article
                key={block.id}
                className="bg-light-surface rounded-xl border border-warm-sand-border p-5 md:p-6 shadow-sm flex flex-col gap-5"
              >
                <header className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`px-3.5 py-1 rounded-full font-label text-label-sm ${getDayBadgeClasses(
                        block.badgeTone
                      )}`}
                    >
                      {block.dayBadge}
                    </span>
                    <h2 className="font-title text-title-lg text-light-on-surface">
                      {block.title}
                    </h2>
                  </div>

                  <span
                    className={`font-mono text-body-sm tabular-nums ${
                      block.isScenicTrain
                        ? 'text-light-tertiary font-semibold'
                        : 'text-light-on-secondary-container'
                    }`}
                  >
                    {block.distanceOrMode}
                  </span>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg bg-light-surface-container-low border border-warm-sand-border/70 p-4 flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-secondary-container">
                      Activities
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">
                      {block.activities}
                    </p>
                  </div>

                  <div className="rounded-lg bg-light-surface-container-low border border-warm-sand-border/70 p-4 flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-tertiary">
                      Stay &amp; Transport
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">
                      {block.stayAndTransport}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Right Sidebar: Guide Collaboration + Trip Cost Summary */}
          <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
            {/* Collaborating Local Guide */}
            <div className="bg-light-surface rounded-xl border border-warm-sand-border p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-light-tertiary">
                  Collaborating Local Guide
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                  Online
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <GuideAvatar
                  src={COLLABORATING_GUIDE.avatar}
                  alt={COLLABORATING_GUIDE.name}
                  name={COLLABORATING_GUIDE.name}
                  size={52}
                  className="w-13 h-13"
                />
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    <Link
                      href="/tour-guides/rohan"
                      className="hover:text-light-secondary transition-colors"
                    >
                      {COLLABORATING_GUIDE.name}
                    </Link>
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1">
                    <span className="tabular-nums">{COLLABORATING_GUIDE.rating}</span>
                    <span
                      className="material-symbols-outlined icon-filled text-label-md text-warning"
                      aria-hidden="true"
                    >
                      star
                    </span>
                    <span>• {COLLABORATING_GUIDE.languages}</span>
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-light-surface-container-low p-3.5 font-body text-body-sm text-light-on-surface-variant">
                {COLLABORATING_GUIDE.quote}
              </div>

              {sentMessages.length > 0 && (
                <div className="flex flex-col gap-2">
                  {sentMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className="self-end max-w-[90%] rounded-lg bg-light-primary text-light-on-primary px-3 py-2 font-body text-body-sm"
                    >
                      {msg}
                    </div>
                  ))}
                </div>
              )}

              {messageOpen ? (
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={guideMessage}
                    onChange={(e) => setGuideMessage(e.target.value)}
                    placeholder={`Message ${COLLABORATING_GUIDE.firstName}...`}
                    className="flex-1 rounded-full border border-warm-sand-border bg-light-surface px-3.5 py-2 font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95"
                  >
                    Send
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setMessageOpen(true)}
                  className="w-full py-2.5 px-4 rounded-full border border-warm-sand-border font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  Message {COLLABORATING_GUIDE.firstName}
                </button>
              )}
            </div>

            {/* Trip Cost Summary */}
            <div className="bg-light-surface rounded-xl border border-warm-sand-border p-6 shadow-sm flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Trip Cost Summary
              </h2>

              <div className="flex flex-col gap-2.5">
                {TRIP_COST_ITEMS.map((item) => {
                  const isExcluded = item.optional && !includeGuide;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 font-body text-body-md"
                    >
                      <label className="flex items-center gap-2 text-light-on-surface-variant cursor-pointer">
                        {item.optional && (
                          <input
                            type="checkbox"
                            checked={includeGuide}
                            onChange={(e) => {
                              setIncludeGuide(e.target.checked);
                              setBookingConfirmed(false);
                            }}
                            className="rounded text-light-primary focus:ring-light-primary"
                          />
                        )}
                        <span className={isExcluded ? 'line-through opacity-60' : ''}>
                          {item.label}
                        </span>
                      </label>
                      <span
                        className={`font-mono text-body-md tabular-nums ${
                          isExcluded
                            ? 'text-light-outline line-through'
                            : 'text-light-on-surface'
                        }`}
                      >
                        ${item.amount.toLocaleString('en-US')}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-warm-sand-border pt-4 flex items-baseline justify-between gap-2">
                <span className="font-title text-title-md text-light-on-surface">
                  Total Estimate
                </span>
                <span className="font-display text-headline-md text-light-primary tabular-nums">
                  ${totalEstimate.toLocaleString('en-US')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setBookingConfirmed(true)}
                className={
                  bookingConfirmed
                    ? 'w-full py-3 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                    : 'w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity'
                }
              >
                {bookingConfirmed ? 'Package Reserved — Confirmation Sent ✓' : 'Confirm & Book Package'}
              </button>

              {bookingConfirmed && (
                <p className="font-body text-body-sm text-light-tertiary text-center">
                  Itinerary reference <strong>#PE-2027-SL10</strong> saved.{' '}
                  <Link href="/explore-destinations" className="underline font-semibold">
                    Browse more destinations
                  </Link>
                </p>
              )}
            </div>
          </aside>
        </section>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
