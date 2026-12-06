import { Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/site";
import "@/app/globals.css";

/* next/font stahuje font pri buildu a servuje lokalne (bez Google CDN v runtime) */
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const siteViewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#244d36",
};

export function DocumentShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={locale} className={`${montserrat.variable} ${montserrat.className}`}>
      <body className="bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
