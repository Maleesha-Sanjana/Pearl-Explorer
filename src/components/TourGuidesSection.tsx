import Link from 'next/link';
import GuideAvatar from '@/components/GuideAvatar';
import { TOUR_GUIDES } from '@/data/landingData';

export default function TourGuidesSection() {
  return (
    <section id="tour-guides" className="py-16 md:py-20 bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Licensed Sri Lankan Tour Guides
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Co-create your custom itinerary directly with a certified local specialist before you
              board your flight.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-tertiary-container text-light-on-tertiary-container self-start md:self-auto">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              forum
            </span>
            <span className="font-label text-label-md">
              Live Guide Itinerary Collaboration Included
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TOUR_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="h-full bg-light-surface rounded-lg border border-warm-sand-border shadow-sm p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <GuideAvatar
                    src={guide.image}
                    alt={guide.imageAlt}
                    name={guide.name}
                    size={64}
                    className="w-16 h-16"
                  />
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface">{guide.name}</h3>
                    <p
                      className={
                        guide.specialtyTone === 'tertiary'
                          ? 'font-body text-body-sm text-light-tertiary'
                          : 'font-body text-body-sm text-light-on-secondary-container'
                      }
                    >
                      {guide.specialty}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <span
                        className="material-symbols-outlined icon-filled text-title-sm text-warning"
                        aria-hidden="true"
                      >
                        star
                      </span>
                      <span className="font-label text-label-md text-light-on-surface tabular-nums">
                        {guide.rating}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        ({guide.tripsCount} trips)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 py-3 border-y border-warm-sand-border">
                  <div>
                    <div className="font-label text-label-sm text-light-on-surface-variant">
                      Languages
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">
                      {guide.languages}
                    </div>
                  </div>
                  <div>
                    <div className="font-label text-label-sm text-light-on-surface-variant">
                      Experience
                    </div>
                    <div className="font-body text-body-md text-light-on-surface">
                      {guide.experience}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-tertiary">
                    {guide.availability}
                  </span>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    ${guide.ratePerDay} / day
                  </span>
                </div>
              </div>

              <footer className="grid grid-cols-2 gap-3">
                <Link
                  href={`/tour-guides/${guide.id}`}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  <span>View Profile</span>
                </Link>
                <Link
                  href="/tour-guides"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity"
                >
                  <span>Book Guide</span>
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
