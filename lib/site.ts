import type { Metadata } from "next";

export const SITE_URL = "https://ubytovaniuholoubka.cz";
export const SITE_NAME = "Ubytování u Holoubka";

export const locales = ["cs"] as const;
export type Locale = (typeof locales)[number];

export const homeRoutes: Record<Locale, string> = {
  cs: "/",
};

const metaCopy = {
  title: "Ubytování u Holoubka | Celý dům v Pasohlávkách až pro 15 osob",
  description:
    "Celý dům v Pasohlávkách 70 až pro 15 osob. Čtyři ložnice, tři koupelny, herna, oplocená zahrada. Asi 500 m k Novomlýnským nádržím. Hodnocení 9,0 na Booking.com.",
  ogAlt: "Dům Ubytování u Holoubka v Pasohlávkách",
};

export function sectionHref(_locale: Locale, id: string): string {
  return `/#${id}`;
}

export function buildSiteMetadata(_locale: Locale = "cs"): Metadata {
  const verificationId = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

  return {
    metadataBase: new URL(SITE_URL),
    title: metaCopy.title,
    description: metaCopy.description,
    applicationName: SITE_NAME,
    keywords: [
      "ubytování Pasohlávky",
      "U Holoubka",
      "Nové Mlýny",
      "pronájem domu",
      "Pálava",
      "Aqualand Moravia",
      "celý dům",
      "15 osob",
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
          url: "/foto/exterier-dum.jpg",
          width: 2000,
          height: 1355,
          alt: metaCopy.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaCopy.title,
      description: metaCopy.description,
      images: ["/foto/exterier-dum.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: {
      icon: [
        { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
    },
    ...(verificationId
      ? { verification: { google: verificationId } }
      : {}),
  };
}
