import Image from 'next/image';
import Link from 'next/link';
import { POPULAR_DESTINATIONS } from '@/data/landingData';

interface PopularDestinationsProps {
  searchQuery?: string;
  onClearSearch?: () => void;
}

export default function PopularDestinations({
  searchQuery = '',
  onClearSearch,
}: PopularDestinationsProps) {
  const normalized = searchQuery.trim().toLowerCase();
  const filtered = normalized
    ? POPULAR_DESTINATIONS.filter(
        (dest) =>
          dest.name.toLowerCase().includes(normalized) ||
          dest.regionLabel.toLowerCase().includes(normalized) ||
          dest.description.toLowerCase().includes(normalized)
      )
    : POPULAR_DESTINATIONS;

  return (
    <section id="destinations" className="py-16 md:py-20 bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Popular Destinations
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              From mist-draped tea valleys to leopard-rich savannas and UNESCO coastal forts.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {normalized && onClearSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="font-label text-label-md text-light-secondary hover:underline"
              >
                Clear search (&ldquo;{searchQuery}&rdquo;)
              </button>
            )}
            <a
              href="#trip-planner"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-secondary-container hover:text-light-primary transition-colors"
            >
              <span>View all on Sri Lanka map</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg border border-warm-sand-border bg-light-surface-container-low p-8 text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-lg text-light-on-surface">
              No featured destinations matched &ldquo;{searchQuery}&rdquo;.
            </p>
            {onClearSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
              >
                Show All Destinations
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {filtered.map((dest) => (
              <article
                key={dest.id}
                className="h-full bg-light-surface rounded-lg border border-warm-sand-border shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform duration-surface-enter"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={dest.image}
                      alt={dest.imageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-secondary-container">
                      {dest.regionLabel}
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{dest.name}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {dest.description}
                    </p>
                  </div>
                </div>
                <footer className="px-5 pb-5 pt-2 flex items-center justify-between">
                  <span className="font-label text-label-md text-light-tertiary">
                    {dest.bestSeason}
                  </span>
                  <Link
                    href={`/explore-destinations/${dest.id}`}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
                  >
                    <span>Explore</span>
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        )}

        <div className="flex justify-center pt-2">
          <Link
            href="/explore-destinations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-warm-sand-border bg-light-surface font-label text-label-lg text-light-primary hover:bg-light-surface-dim transition-colors"
          >
            <span>Explore All 8 Destinations</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
