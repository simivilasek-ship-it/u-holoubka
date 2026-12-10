import Image from "next/image";
import Link from "next/link";
import { getDict, getHeroImage, PHONE_HREF, PHONE_LABEL, PREVIO_URL } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const image = getHeroImage(locale);

  return (
    <section id="uvod" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="hero-photo hero-photo-mobile"
        />
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes="50vw"
          className="hero-photo hero-photo-desktop"
          aria-hidden="true"
        />
      </div>

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-kicker">{t.hero.eyebrow}</p>
          <h1 id="hero-heading">
            {t.hero.title.split("\n").map((line) => (
              <span key={line} className="hero-title-line">
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-sub">{t.hero.sentence}</p>

          <div className="hero-actions">
            <a
              href={PREVIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn-solid"
            >
              {t.hero.ctaPrevio}
            </a>
            <a
              href={PHONE_HREF}
              aria-label={`${t.hero.ctaCall} ${PHONE_LABEL}`}
              className="hero-btn hero-btn-call"
            >
              {t.hero.ctaCall} {PHONE_LABEL}
            </a>
          </div>

          <p className="mt-4 text-[15px] text-mid">
            <Link
              href={sectionHref(locale, "poptavka")}
              className="font-semibold text-accent underline-offset-2 hover:underline"
            >
              {t.hero.ctaEnquire}
            </Link>
          </p>

          <ul className="hero-facts">
            {t.hero.facts.map((item) => (
              <li key={item}>
                <span className="hero-tick" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
