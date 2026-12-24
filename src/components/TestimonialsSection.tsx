import Image from 'next/image';
import { TESTIMONIALS } from '@/data/landingData';

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-20 bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Loved by International Travelers
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Verified stories from guests who planned their Sri Lankan adventure from home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="h-full bg-light-surface-container-low rounded-lg border border-warm-sand-border p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-1 text-warning">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined icon-filled text-title-md"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-body-md text-light-on-surface">{item.quote}</p>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-warm-sand-border">
                <Image
                  src={item.avatar}
                  alt={item.author}
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-full object-cover shrink-0"
                />
                <div>
                  <div className="font-title text-title-sm text-light-on-surface">{item.author}</div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">
                    {item.meta}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
