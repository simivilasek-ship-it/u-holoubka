import {
  ctaOutline,
  ctaPrimary,
  getDict,
  PHONE_HREF,
  PHONE_LABEL,
  PREVIO_URL,
  PROCESS_STEPS,
} from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function Booking({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="rezervace"
      aria-labelledby="booking-heading"
      className="border-t border-line bg-bg-alt py-20 md:py-32"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="max-w-[40rem]">
          <h2
            id="booking-heading"
            className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
          >
            {t.process.title}
          </h2>
          <p className="mt-3 text-[17px] leading-[1.65] text-mid">{t.process.subtitle}</p>
        </div>

        <ol className="mt-10 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title.cs}>
              <div className="mb-3 flex size-8 items-center justify-center rounded-[6px] bg-dark text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mb-1.5 text-[1.05rem] font-bold text-dark">
                {step.title[locale]}
              </h3>
              <p className="text-[15px] leading-[1.65] text-mid">{step.text[locale]}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 border-t border-line pt-10">
          <h3 className="text-[1.25rem] font-bold text-dark md:text-[1.4rem]">{t.direct.title}</h3>
          <p className="mt-2 max-w-[40rem] text-[16px] leading-[1.65] text-mid">{t.direct.intro}</p>

          <ul className="mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3 sm:gap-6">
            {t.direct.points.map((point) => (
              <li key={point.lead} className="flex gap-2.5">
                <span className="mt-0.5 shrink-0 font-semibold text-accent" aria-hidden="true">
                  ✓
                </span>
                <p className="m-0 text-[15px] leading-[1.55] text-mid">
                  <strong className="font-bold text-dark">{point.lead}. </strong>
                  {point.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={PREVIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaPrimary}
          >
            {t.process.cta}
          </a>
          <a
            href={PHONE_HREF}
            aria-label={`${t.process.ctaCall} ${PHONE_LABEL}`}
            className={ctaOutline}
          >
            {t.process.ctaCall} {PHONE_LABEL}
          </a>
          <a
            href={sectionHref(locale, "poptavka")}
            className="inline-flex min-h-12 items-center justify-center px-2 text-[15px] font-semibold text-accent no-underline underline-offset-2 hover:underline"
          >
            {t.process.ctaEnquire}
          </a>
        </div>
      </div>
    </section>
  );
}
