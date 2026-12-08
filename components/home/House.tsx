"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import {
  getDict,
  getHouseCategoryPhotos,
  getPhoto,
  HOUSE_PHOTO_CATEGORIES,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

function scrollToGallery() {
  const section = document.getElementById("fotografie");
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function House({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [lightbox, setLightbox] = useState<{ index: number; category: number } | null>(null);

  function openCategory(categoryIndex: number) {
    const photos = getHouseCategoryPhotos(locale, categoryIndex);
    if (photos.length === 0) {
      scrollToGallery();
      return;
    }
    setLightbox({ category: categoryIndex, index: 0 });
  }

  const lightboxPhotos =
    lightbox === null ? [] : getHouseCategoryPhotos(locale, lightbox.category);

  return (
    <section
      id="dum"
      aria-labelledby="house-heading"
      className="border-t border-line bg-bg pt-28 pb-16 md:pt-48 md:pb-28"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="max-w-[40rem] text-left md:mx-auto md:text-center">
          <p className="text-[12px] font-bold tracking-[0.14em] text-accent uppercase">
            {t.nav.house}
          </p>
          <h2
            id="house-heading"
            className="mt-2.5 text-[28px] leading-[1.12] font-bold text-dark md:mt-3 md:text-[40px]"
          >
            {t.house.title}
          </h2>
          <p className="mt-2.5 text-[17px] leading-snug font-semibold text-dark md:mt-3 md:text-[20px]">
            {t.house.lead}
          </p>
          <p className="mt-3 text-[16px] leading-[1.6] text-mid md:mt-4 md:text-[17px] md:leading-[1.65]">
            {t.house.intro}
          </p>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-0 divide-y divide-line p-0 md:mt-12 md:grid-cols-2 md:gap-6 md:divide-y-0 lg:grid-cols-4 lg:gap-5">
          {t.house.points.map((point, index) => {
            const coverId = HOUSE_PHOTO_CATEGORIES[index]?.coverId ?? HOUSE_PHOTO_CATEGORIES[0].coverId;
            const photo = getPhoto(coverId, locale);
            return (
              <li
                key={point.label}
                className="flex gap-3.5 py-4 first:pt-0 last:pb-0 md:h-full md:flex-col md:gap-0 md:overflow-hidden md:rounded-[10px] md:bg-white md:py-0 md:shadow-[0_10px_28px_rgba(30,36,33,0.08)]"
              >
                <div className="relative size-[4.75rem] shrink-0 overflow-hidden rounded-[8px] bg-bg-alt md:aspect-[4/3] md:size-auto md:rounded-none">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 45vw, 76px"
                    className="size-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center md:p-5 lg:p-6">
                  <h3 className="text-[1.05rem] leading-snug font-bold text-dark md:text-[1.15rem]">
                    {point.label}
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-[1.55] text-mid md:mt-2 md:flex-1 md:text-[15px] md:leading-[1.65]">
                    {point.text}
                  </p>
                  <button
                    type="button"
                    onClick={() => openCategory(index)}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-[15px] font-semibold text-accent transition-colors hover:text-accent-lt md:mt-4"
                  >
                    <span>{t.house.cardCta}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col items-stretch gap-4 md:mt-10 md:items-center">
          <p className="max-w-[40rem] text-left text-[14px] leading-relaxed text-soft md:text-center md:text-[15px]">
            {t.house.note}
          </p>
        </div>
      </div>

      <Lightbox
        images={lightboxPhotos}
        start={lightbox?.index ?? null}
        onClose={() => setLightbox(null)}
        labels={{
          close: t.gallery.close,
          prev: t.gallery.prev,
          next: t.gallery.next,
        }}
      />
    </section>
  );
}
