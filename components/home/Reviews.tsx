import {
  BOOKING_RATING,
  BOOKING_URL,
  ctaAccentOutline,
  ctaPrimary,
  getDict,
  GUEST_REVIEWS,
  PREVIO_URL,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="recenze"
      aria-labelledby="reviews-heading"
      className="border-t border-line bg-bg-alt py-16 md:py-28"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[2fr_3fr] md:gap-14 lg:gap-16">
          <div>
            <h2
              id="reviews-heading"
              className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
            >
              {t.reviews.title}
            </h2>

            <div className="mt-8">
              <p className="m-0 flex items-baseline gap-2 font-bold tracking-tight text-dark">
                <span className="text-[72px] leading-none md:text-[88px]">
                  {BOOKING_RATING}
                </span>
                <span className="text-2xl text-mid md:text-3xl">/ 10</span>
              </p>
              <p className="mt-3 text-sm text-mid">
                {t.reviews.scoreCaption}, {t.reviews.reviewCountLabel}
              </p>
            </div>

            <div className="mt-8 flex w-full max-w-[300px] flex-col gap-3">
              <a
                href={PREVIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ctaPrimary} w-full`}
              >
                {t.reviews.ctaPrevio}
              </a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ctaAccentOutline} w-full`}
              >
                {t.reviews.ctaBooking}
              </a>
            </div>
          </div>

          <ul className="m-0 list-none p-0">
            {GUEST_REVIEWS.map((review, idx) => (
              <li
                key={`${review.name.cs}-${idx}`}
                className="border-b border-line py-7 first:pt-0 last:border-b-0 last:pb-0"
              >
                <blockquote className="m-0 text-[18px] leading-[1.55] text-dark md:text-[20px]">
                  „{review.text[locale]}“
                </blockquote>
                <p className="mt-4 text-[13px] text-soft md:text-[14px]">
                  <span className="font-semibold text-dark">{review.name[locale]}</span>
                  <span>, Booking.com</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
