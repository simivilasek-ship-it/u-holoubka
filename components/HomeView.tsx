import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Conditions } from "@/components/home/Conditions";
import { Contact } from "@/components/home/Contact";
import { Direct } from "@/components/home/Direct";
import { Faq } from "@/components/home/Faq";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { House } from "@/components/home/House";
import { Process } from "@/components/home/Process";
import { Reviews } from "@/components/home/Reviews";
import { Surroundings } from "@/components/home/Surroundings";
import { buildLodgingJsonLd } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function HomeView({ locale }: { locale: Locale }) {
  const jsonLd = buildLodgingJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header locale={locale} />
      <main className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <Hero locale={locale} />
        <House locale={locale} />
        <Gallery locale={locale} />
        <Process locale={locale} />
        <Conditions locale={locale} />
        <Direct locale={locale} />
        <Reviews locale={locale} />
        <Faq locale={locale} />
        <Surroundings locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <MobileStickyBar locale={locale} />
    </>
  );
}
