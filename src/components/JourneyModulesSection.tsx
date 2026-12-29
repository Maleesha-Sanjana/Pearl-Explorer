import Link from 'next/link';

interface JourneyModulesSectionProps {
  onOpenAiAssistant?: () => void;
}

export default function JourneyModulesSection({ onOpenAiAssistant }: JourneyModulesSectionProps) {
  return (
    <section
      id="journey-modules"
      className="py-16 md:py-20 bg-light-surface border-y border-warm-sand-border"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Everything Else for Your Journey
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Jump straight into private transport, wildlife safaris, cultural festivals, or instant
              AI trip planning.
            </p>
          </div>
          <a
            href="#trip-planner"
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-warm-sand-border bg-light-surface-container-low font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors"
          >
            <span
              className="material-symbols-outlined text-title-sm text-light-primary"
              aria-hidden="true"
            >
              menu_book
            </span>
            <span>Visa, Weather &amp; Travel Guide</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <Link
            href="/transport"
            className="group h-full bg-light-surface-container-low rounded-xl border border-warm-sand-border p-6 shadow-sm hover:border-light-primary transition-colors flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3">
              <span className="w-11 h-11 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  directions_car
                </span>
              </span>
              <span className="font-label text-label-sm text-light-on-secondary-container">
                Cars, Vans &amp; Transfers
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                Private Transport
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Airport pickups, SUVs, and KDH vans with English-speaking tourist drivers from $38.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary">
              <span>Explore Transport</span>
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </Link>

          <Link
            href="/safari-activities"
            className="group h-full bg-light-surface-container-low rounded-xl border border-warm-sand-border p-6 shadow-sm hover:border-light-primary transition-colors flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3">
              <span className="w-11 h-11 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  pets
                </span>
              </span>
              <span className="font-label text-label-sm text-light-tertiary">
                Yala, Minneriya &amp; Ocean
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                Safari &amp; Adventures
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Ethical leopard tracking, elephant gatherings, whale watching, and highland treks.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary">
              <span>Browse Experiences</span>
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </Link>

          <Link
            href="/festivals"
            className="group h-full bg-light-surface-container-low rounded-xl border border-warm-sand-border p-6 shadow-sm hover:border-light-primary transition-colors flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3">
              <span className="w-11 h-11 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  celebration
                </span>
              </span>
              <span className="font-label text-label-sm text-light-on-secondary-container">
                Seasonal Calendar
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                Festivals &amp; Culture
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Kandy Esala Perahera, Vesak lantern nights, and island-wide cultural celebrations.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary">
              <span>View Calendar</span>
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onOpenAiAssistant}
            className="group h-full text-left bg-light-surface-container-low rounded-xl border border-warm-sand-border p-6 shadow-sm hover:border-light-primary transition-colors flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3">
              <span className="w-11 h-11 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  auto_awesome
                </span>
              </span>
              <span className="font-label text-label-sm text-light-on-secondary-container">
                Smart Route &amp; Budget
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                AI Trip Assistant
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Generate a custom day-by-day Sri Lanka route and live USD budget in seconds.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary">
              <span>Plan with AI</span>
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
