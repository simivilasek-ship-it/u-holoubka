import Image from "next/image";
import { ctaPrimary, getDict, getPhoto, PREVIO_URL } from "@/lib/content";
import { withBase } from "@/lib/paths";
import type { Locale } from "@/lib/site";

export function Direct({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photo = getPhoto("holub-v-okne", locale);

  return (
    <section
      id="proc-naprimo"
      aria-labelledby="direct-heading"
      className="border-t border-line bg-bg"
    >
      <div className="mx-auto flex w-full max-w-[var(--content-max)] flex-col items-center gap-8 px-4 py-16 sm:px-6 md:py-28 lg:flex-row lg:items-center lg:gap-14">
        <figure className="m-0 w-full max-w-[17rem] shrink-0 sm:max-w-[18.5rem] lg:mx-0">
          <div className="overflow-hidden rounded-[6px] shadow-[0_14px_36px_rgba(30,36,33,0.14)]">
            <Image
              src={withBase(photo.src)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              sizes="296px"
              className="h-auto w-full"
            />
          </div>
        </figure>

        <div className="w-full min-w-0 flex-1">
          <h2
            id="direct-heading"
            className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
          >
            {t.direct.title}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-mid">{t.direct.intro}</p>

          <ul className="mt-8 list-none space-y-5 p-0">
            {t.direct.points.map((point) => (
              <li key={point.lead} className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-[17px] font-semibold text-accent" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <p className="m-0 text-[17px] leading-[1.65] text-mid">
                    <strong className="font-bold text-dark">{point.lead}. </strong>
                    {point.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href={PREVIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaPrimary}
            >
              {t.direct.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
