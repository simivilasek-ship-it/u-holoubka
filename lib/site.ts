import type { Metadata } from "next";
import { withBase } from "@/lib/paths";

/** Produkční URL (apex doména). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ubytovaniuholoubka.cz";
export const SITE_NAME = "Ubytování u Holoubka";

export const locales = ["cs"] as const;
export type Locale = (typeof locales)[number];

export const homeRoutes: Record<Locale, string> = {
  cs: "/",
};

const metaCopy = {
  title: "Ubytování u Holoubka | Celý dům Pasohlávky, 15 lůžek, sauna",
  description:
    "Pronájem celého domu v Pasohlávkách 70 u Nových Mlýnů. 15 lůžek, 4 ložnice, 3 koupelny, sauna, dvě herny a oplocená zahrada. Termín a cenu uvidíte v Previu, nebo zavolejte. Hodnocení 9,0 na Booking.com.",
  ogAlt: "Letecký pohled na dům Ubytování u Holoubka v Pasohlávkách, v pozadí vesnice",
};

/** Cesty pro <Link> / router bez basePath (Next ho přidá sám). */
export function sectionHref(_locale: Locale, id: string): string {
  return `/#${id}`;
}

export function buildSiteMetadata(_locale: Locale = "cs"): Metadata {
  const verificationId = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const ogImage = `${SITE_URL}/foto/dron-dum-hero.jpg`;

  return {
    metadataBase: new URL(`${SITE_URL}/`),
    title: metaCopy.title,
    description: metaCopy.description,
    applicationName: SITE_NAME,
    keywords: [
      "ubytování Pasohlávky",
      "U Holoubka",
      "Nové Mlýny",
      "pronájem domu Pasohlávky",
      "sauna Pasohlávky",
      "Pálava",
      "Aqualand Moravia",
      "celý dům",
      "15 lůžek",
      "rezervace napřímo",
    ],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    alternates: {
      canonical: "/",
      languages: { "cs-CZ": "/" },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/`,
      siteName: SITE_NAME,
      title: metaCopy.title,
      description: metaCopy.description,
      locale: "cs_CZ",
      images: [
        {
          url: ogImage,
          width: 1024,
          height: 766,
          alt: metaCopy.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaCopy.title,
      description: metaCopy.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: {
      icon: [
        { url: withBase("/icons/favicon-16x16.png"), sizes: "16x16", type: "image/png" },
        { url: withBase("/icons/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
        { url: withBase("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
        { url: withBase("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: withBase("/icons/apple-touch-icon.png"), sizes: "180x180" }],
    },
    ...(verificationId
      ? { verification: { google: verificationId } }
      : {}),
  };
}
