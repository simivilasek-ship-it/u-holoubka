"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  COVERFLOW_CARDS,
  getDict,
  getPhoto,
  HOUSE_FACTS_ROW,
} from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

import "swiper/css";
import "swiper/css/effect-coverflow";

export function House({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const total = COVERFLOW_CARDS.length;

  const onSlideChange = useCallback((instance: SwiperType) => {
    setActive(instance.realIndex);
  }, []);

  return (
    <section
      id="dum"
      aria-labelledby="house-heading"
      className="overflow-x-hidden bg-bg py-16 md:py-28"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="mx-auto max-w-[40rem] text-center">
          <h2
            id="house-heading"
            className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
          >
            {t.house.title}
          </h2>
          <p className="mt-4 text-[20px] leading-[1.35] font-semibold text-dark md:text-[22px]">
            {t.house.lead}
          </p>
          <p className="mt-4 text-[17px] leading-[1.65] text-mid">{t.house.intro}</p>
          <ul className="mx-auto mt-8 max-w-[36rem] list-none space-y-4 p-0 text-left">
            {t.house.points.map((point) => (
              <li key={point.label} className="text-[16px] leading-[1.7] text-mid md:text-[17px]">
                <strong className="font-semibold text-dark">{point.label}:</strong> {point.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="apartment-coverflow mt-10 md:mt-12">
          <Swiper
            modules={[EffectCoverflow]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            slideToClickedSlide
            loop
            loopAdditionalSlides={2}
            speed={600}
            coverflowEffect={{
              rotate: 28,
              stretch: 0,
              depth: 180,
              modifier: 1,
              scale: 0.92,
              slideShadows: false,
            }}
            onSwiper={setSwiper}
            onSlideChange={onSlideChange}
            className="apartment-coverflow-swiper"
          >
            {COVERFLOW_CARDS.map((card) => {
              const image = getPhoto(card.photoId, locale);
              return (
                <SwiperSlide key={card.id} className="apartment-coverflow-slide">
                  <Link
                    href={sectionHref(locale, "fotografie")}
                    className="apartment-coverflow-card"
                    aria-label={card.name[locale]}
                    tabIndex={-1}
                  >
                    <div className="apartment-coverflow-photo">
                      <Image
                        src={image.src}
                        alt=""
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        sizes="(min-width: 768px) 720px, 92vw"
                        className="size-full object-cover"
                      />
                      <span className="apartment-coverflow-dim" aria-hidden="true" />
                      <h3 className="apartment-coverflow-title">{card.name[locale]}</h3>
                    </div>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <div className="apartment-coverflow-controls">
            <button
              type="button"
              className="apartment-coverflow-nav"
              aria-label={t.house.prev}
              onClick={() => swiper?.slidePrev()}
            >
              ‹
            </button>
            <span className="apartment-coverflow-counter" aria-live="polite">
              {active + 1} / {total}
            </span>
            <button
              type="button"
              className="apartment-coverflow-nav"
              aria-label={t.house.next}
              onClick={() => swiper?.slideNext()}
            >
              ›
            </button>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[48rem] md:mt-10">
          <ul className="house-facts m-0 grid list-none grid-cols-2 gap-y-5 p-0 sm:grid-cols-3 md:grid-cols-5 md:gap-y-0">
            {HOUSE_FACTS_ROW.map((fact) => (
              <li
                key={fact.value + fact.label.cs}
                className="flex flex-col items-center justify-center px-2 text-center"
              >
                <p className="m-0 text-[22px] leading-none font-bold tracking-tight text-dark md:text-[26px]">
                  {fact.value}
                </p>
                <p className="mt-1.5 text-[12px] leading-snug text-soft md:text-[13px]">
                  {fact.label[locale]}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-center text-[15px] leading-relaxed text-soft">
            {t.house.note}
          </p>
        </div>
      </div>
    </section>
  );
}
