import { ctaPrimary, getDict, PREVIO_URL, PROCESS_STEPS } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function Process({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="rezervace"
      aria-labelledby="process-heading"
      className="border-t border-line bg-bg py-14 md:py-28"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="max-w-[40rem]">
          <h2
            id="process-heading"
            className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
          >
            {t.process.title}
          </h2>
          <p className="mt-3 text-[17px] leading-[1.65] text-mid">{t.process.subtitle}</p>
        </div>

        <ol className="mt-10 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title.cs}>
              <div className="mb-4 flex size-9 items-center justify-center rounded-[6px] bg-dark text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mb-2 text-[1.05rem] font-bold text-dark">
                {step.title[locale]}
              </h3>
              <p className="text-[15px] leading-[1.7] text-mid">{step.text[locale]}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <a
            href={PREVIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaPrimary}
          >
            {t.process.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
