'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';
import AiAssistantWidget from '@/components/AiAssistantWidget';
import Footer from '@/components/Footer';
import GuideAvatar from '@/components/GuideAvatar';
import Navbar from '@/components/Navbar';
import { GuideChatMessage, TourGuideItem } from '@/data/landingData';

interface GuideProfileClientProps {
  guide: TourGuideItem;
}

function getGuideReply(guide: TourGuideItem, message: string): string {
  const q = message.toLowerCase();
  if (q.includes('train') || q.includes('ella') || q.includes('kandy')) {
    return `I can lock in first-class observation car seats for the Kandy–Ella route and meet you at Ella station with your luggage. Anything else to include?`;
  }
  if (q.includes('hotel') || q.includes('stay') || q.includes('lunch') || q.includes('food')) {
    return `Done! I'll add a curated local stop and share 2–3 boutique stays near that area in your Trip Planner.`;
  }
  if (q.includes('safari') || q.includes('yala') || q.includes('whale') || q.includes('leopard')) {
    return `I'll reserve our 05:30 AM dawn gate entry and coordinate the jeep permit in advance so we avoid peak crowds.`;
  }
  return `Thanks! I've noted "${message}" for your itinerary. Feel free to add me to your Trip Cart and we can fine-tune every day together.`;
}

export default function GuideProfileClient({ guide }: GuideProfileClientProps) {
  const [bookedInCart, setBookedInCart] = useState(false);
  const [chatMessages, setChatMessages] = useState<GuideChatMessage[]>(guide.initialChat);
  const [draftMessage, setDraftMessage] = useState('');
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = draftMessage.trim();
    if (!trimmed) return;
    setDraftMessage('');
    setChatMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { sender: 'guide', text: getGuideReply(guide, trimmed) },
      ]);
    }, 300);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Top Profile Header Band */}
        <section className="bg-light-surface-dim border-b border-warm-sand-border py-10 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
            <Link
              href="/tour-guides"
              className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Tour Guides</span>
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-5">
                <GuideAvatar
                  src={guide.image}
                  alt={guide.imageAlt}
                  name={guide.name}
                  size={84}
                  className="w-20 h-20"
                />
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                      {guide.licenseBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface tabular-nums">
                      <span
                        className="material-symbols-outlined icon-filled text-title-sm text-warning"
                        aria-hidden="true"
                      >
                        star
                      </span>
                      <span>{guide.rating}</span>
                      <span className="font-body text-light-on-surface-variant font-normal">
                        ({guide.tripsCount} verified trips)
                      </span>
                    </span>
                  </div>

                  <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                    {guide.name}
                  </h1>

                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {guide.specialty} Specialist • {guide.languages.replace(', ', ' & ')} •{' '}
                    {guide.experience} Experience
                  </p>
                </div>
              </div>

              {/* Daily Rate + Book CTA Card */}
              <div className="rounded-xl border border-warm-sand-border bg-light-surface px-5 py-4 shadow-sm flex flex-wrap items-center justify-between sm:justify-end gap-5 shrink-0">
                <div>
                  <div className="font-label text-label-sm text-light-on-surface-variant">
                    Daily Rate
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-headline-md text-light-primary tabular-nums">
                      ${guide.ratePerDay}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      / day
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setBookedInCart((prev) => !prev)}
                  className={
                    bookedInCart
                      ? 'px-5 py-2.5 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md transition-colors'
                      : 'px-5 py-2.5 rounded-full bg-light-secondary text-white font-label text-label-md hover:opacity-95 transition-opacity'
                  }
                >
                  {bookedInCart ? 'Booked in Trip Cart ✓' : 'Book Guide in Trip Cart'}
                </button>
              </div>
            </div>

            {bookedInCart && (
              <div className="rounded-lg border border-light-tertiary/30 bg-light-tertiary-container px-4 py-3 text-light-on-tertiary-container font-body text-body-sm flex flex-wrap items-center justify-between gap-3">
                <span>
                  <strong>{guide.name}</strong> added to your Trip Cart (${guide.ratePerDay}/day).
                </span>
                <Link href="/trip-planner" className="font-label text-label-md underline">
                  Review in Trip Planner →
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* About + Reviews & Live Collaboration Chat */}
        <section className="py-12 md:py-16 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: About + Recent Traveler Reviews */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  About {guide.firstName}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {guide.aboutLong}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Recent Traveler Reviews
                </h2>

                <div className="flex flex-col gap-4">
                  {guide.reviews.map((rev) => (
                    <article
                      key={rev.reviewer}
                      className="rounded-xl border border-warm-sand-border bg-light-surface-container-low p-5 flex flex-col gap-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-title text-title-sm text-light-on-surface">
                          {rev.reviewer} • {rev.country}
                        </span>
                        <span className="font-mono text-label-sm text-light-on-secondary-container tabular-nums">
                          {rev.rating} ★ • {rev.tripTag}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {rev.comment}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Collaborate with Guide Live Chat */}
            <aside className="lg:col-span-5 rounded-xl border border-warm-sand-border bg-light-surface shadow-sm overflow-hidden flex flex-col">
              <header className="bg-light-primary text-light-on-primary px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-title text-title-md text-light-on-primary">
                    Collaborate with {guide.firstName}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-primary/80">
                    Co-edit your itinerary before booking
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-light-secondary text-white font-label text-label-sm shrink-0">
                  Online
                </span>
              </header>

              <div className="p-4 bg-light-surface-dim/50 flex flex-col gap-3 min-h-[220px] max-h-[340px] overflow-y-auto">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={
                      msg.sender === 'user'
                        ? 'self-end max-w-[85%] rounded-lg bg-light-primary text-light-on-primary px-4 py-2.5 font-body text-body-sm shadow-sm'
                        : 'self-start max-w-[88%] rounded-lg bg-light-surface border border-warm-sand-border px-4 py-3 font-body text-body-sm text-light-on-surface shadow-sm'
                    }
                  >
                    {msg.text}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={handleSendMessage}
                className="p-3 bg-light-surface border-t border-warm-sand-border flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draftMessage}
                  onChange={(e) => setDraftMessage(e.target.value)}
                  placeholder={`Message ${guide.firstName} about your route...`}
                  className="flex-1 rounded-full border border-warm-sand-border bg-light-surface px-4 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 transition-opacity shrink-0"
                >
                  Send
                </button>
              </form>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
      <AiAssistantWidget isOpen={aiChatOpen} onToggle={setAiChatOpen} />
    </>
  );
}
