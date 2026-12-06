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
  PHONE_SECONDARY_HREF,
  PHONE_SECONDARY_LABEL,
  PRIVACY_PATH,
} from "@/lib/content";
import { withBase } from "@/lib/paths";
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
    <footer className="bg-dark pt-16 pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-white/65 lg:pb-10">
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_auto_auto] lg:gap-16">
          <div>
            <Link href={homeRoutes[locale]} className="inline-block no-underline">
              <BrandLogo light />
            </Link>
            <p className="mt-4 max-w-sm text-[13px] leading-[1.75] text-white/60">
              {t.footer.description}
            </p>
            <p className="mt-3 text-[13px] text-white/55">{ADDRESS_FULL}</p>
            <p className="mt-2 text-[13px] text-white/45">
              {t.footer.operator}: {OPERATOR_NAME}
              {OPERATOR_ICO ? `, IČO ${OPERATOR_ICO}` : null}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/65 no-underline transition-colors hover:text-accent-warm"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={withBase(PRIVACY_PATH)}
              className="text-sm text-white/65 no-underline transition-colors hover:text-accent-warm"
            >
              {t.footer.privacy}
            </Link>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={PHONE_HREF}
              className="text-sm text-white/75 no-underline transition-colors hover:text-accent-warm"
            >
              {PHONE_LABEL}
            </a>
            <a
              href={PHONE_SECONDARY_HREF}
              className="text-sm text-white/65 no-underline transition-colors hover:text-accent-warm"
            >
              {PHONE_SECONDARY_LABEL}
            </a>
            <a
              href={EMAIL_HREF}
              className="text-sm text-white/75 no-underline transition-colors hover:text-accent-warm"
            >
              {EMAIL}
            </a>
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
