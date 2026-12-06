import { TodoComment } from "@/components/TodoComment";
import {
  ADDRESS_FULL,
  getDict,
  GOOGLE_MAPS_EMBED_URL,
  MAPY_CZ_URL,
  SURROUNDINGS,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

export function Surroundings({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="lokalita"
      aria-labelledby="location-heading"
      className="border-t border-line bg-bg-alt py-16 md:py-28"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2
              id="location-heading"
              className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
            >
              {t.location.title}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-mid">{t.location.intro}</p>
            <p className="mt-3 text-[15px] font-semibold text-dark">{ADDRESS_FULL}</p>

            <div className="mt-8 rounded-[6px] bg-card p-5 shadow-[0_8px_28px_rgba(30,36,33,0.06)] sm:p-6">
              <h3 className="m-0 text-[15px] font-bold text-dark">
                {t.location.distancesTitle}
              </h3>
              <ul className="mt-4 list-none divide-y divide-line p-0">
                {SURROUNDINGS.map((place) => (
                  <li
                    key={place.name.cs}
                    className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <div>
                      <p className="m-0 text-[15px] font-semibold text-dark">
                        {place.name[locale]}
                      </p>
                      <p className="mt-1 text-[14px] leading-snug text-mid">
                        {place.text[locale]}
                      </p>
                    </div>
                    <p className="m-0 shrink-0 text-[14px] font-semibold text-soft sm:text-right">
                      {place.distance[locale]}
                      {place.todoDistance ? (
                        <TodoComment text={`vzdalenost ${place.name.cs}`} />
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-[6px] bg-card shadow-[0_8px_28px_rgba(30,36,33,0.06)]">
              <iframe
                title={t.location.mapTitle}
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full border-0 sm:h-[360px] lg:h-[480px]"
              />
              <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3.5 text-sm">
                <span className="text-mid">{ADDRESS_FULL}</span>
                <a
                  href={MAPY_CZ_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold whitespace-nowrap text-accent no-underline hover:text-accent-lt"
                >
                  {t.location.mapOpen}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
