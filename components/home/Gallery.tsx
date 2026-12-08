"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import {
  ctaAccentOutline,
  FEATURED_GALLERY_COUNT,
  getDict,
  getGalleryImages,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

export function Gallery({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const allImages = getGalleryImages(locale);
  const featured = allImages.slice(0, FEATURED_GALLERY_COUNT);
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section
      id="fotografie"
      aria-labelledby="gallery-heading"
      className="border-t border-line bg-bg-alt py-20 md:py-32"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="max-w-[36rem]">
          <h2
            id="gallery-heading"
            className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
          >
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-[17px] leading-[1.65] text-mid">{t.gallery.subtitle}</p>
        </div>

        <ul className="mt-10 grid list-none grid-cols-2 auto-rows-[150px] gap-3 p-0 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[220px]">
          {featured.map((image, index) => {
            const isHeroTile = index === 0;
            return (
              <li
                key={image.id}
                className={isHeroTile ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(index)}
                  aria-label={`${t.gallery.openLabel}: ${image.caption}`}
                  className="group relative block size-full cursor-pointer overflow-hidden rounded-[6px] border-0 bg-dark/10 p-0 text-left"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    sizes={
                      isHeroTile
                        ? "(min-width: 1024px) 560px, 94vw"
                        : "(min-width: 1024px) 260px, 46vw"
                    }
                    className={`size-full object-cover transition duration-300 group-hover:scale-[1.03]${
                      image.id === "dron-dum-2" ? " photo-dron-dum-2" : ""
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 md:mt-10">
          <button
            type="button"
            onClick={() => setLightbox(0)}
            className={`${ctaAccentOutline} cursor-pointer`}
          >
            {t.gallery.showAll}
          </button>
        </div>
      </div>

      <Lightbox
        images={allImages}
        start={lightbox}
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
