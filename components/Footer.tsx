import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ADDRESS_FULL,
  EMAIL,
  EMAIL_HREF,
  getDict,
  OPERATOR_ICO,
  OPERATOR_NAME,
  PHONE_HREF,
  PHONE_LABEL,
  PRIVACY_PATH,
} from "@/lib/content";
import { homeRoutes, sectionHref, type Locale } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  const links = [
    { href: sectionHref(locale, "dum"), label: t.nav.house },
    { href: sectionHref(locale, "fotografie"), label: t.nav.gallery },
    { href: sectionHref(locale, "rezervace"), label: t.nav.booking },
    { href: sectionHref(locale, "recenze"), label: t.nav.reviews },
    { href: sectionHref(locale, "faq"), label: t.nav.faq },
    { href: sectionHref(locale, "lokalita"), label: t.nav.location },
    { href: sectionHref(locale, "kontakt"), label: t.nav.contact },
  ];

  return (
    <footer className="bg-dark pt-20 pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-white/65 lg:pb-12 lg:pt-24">
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          <div>
            <Link href={homeRoutes[locale]} className="inline-block no-underline">
              <BrandLogo light />
            </Link>
            <div className="mt-5 space-y-1 text-[13px] leading-[1.7] text-white/70">
              <p className="m-0 font-semibold text-white/85">{OPERATOR_NAME}</p>
              <p className="m-0">IČO: {OPERATOR_ICO}</p>
              <p className="m-0">{ADDRESS_FULL}</p>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-[1.7] text-white/50">
              {t.footer.description}
            </p>
          </div>

          <nav className="flex flex-col gap-2.5" aria-label={t.nav.ariaNav}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 no-underline transition-colors hover:text-accent-warm"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={PRIVACY_PATH}
              className="text-sm text-white/70 no-underline transition-colors hover:text-accent-warm"
            >
              {t.footer.privacy}
            </Link>
          </nav>

          <div>
            <p className="m-0 mb-3 text-[12px] font-bold tracking-[0.1em] text-white/45 uppercase">
              {t.nav.contact}
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={PHONE_HREF}
                className="text-sm text-white/80 no-underline transition-colors hover:text-accent-warm"
              >
                {PHONE_LABEL}
              </a>
              <a
                href={EMAIL_HREF}
                className="text-sm text-white/80 no-underline transition-colors hover:text-accent-warm"
              >
                {EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">{t.footer.rights}</p>
          <p className="m-0">
            <a
              href={t.footer.madeByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/55 no-underline transition-colors hover:text-accent-warm"
            >
              {t.footer.madeBy}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
