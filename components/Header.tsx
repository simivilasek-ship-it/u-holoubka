"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { getDict, PHONE_HREF, PHONE_LABEL, PREVIO_URL } from "@/lib/content";
import { homeRoutes, sectionHref, type Locale } from "@/lib/site";

function PhoneIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 fill-current ${className}`} aria-hidden="true">
      <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
    </svg>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [navReady, setNavReady] = useState(false);

  // FAQ a lokalita jen v mobilním menu (+ footer).
  const links = [
    { href: sectionHref(locale, "dum"), id: "dum", label: t.nav.house },
    { href: sectionHref(locale, "fotografie"), id: "fotografie", label: t.nav.gallery },
    { href: sectionHref(locale, "rezervace"), id: "rezervace", label: t.nav.booking },
    { href: sectionHref(locale, "recenze"), id: "recenze", label: t.nav.reviews },
    { href: sectionHref(locale, "faq"), id: "faq", label: t.nav.faq, mobileOnly: true },
    { href: sectionHref(locale, "lokalita"), id: "lokalita", label: t.nav.location, mobileOnly: true },
    { href: sectionHref(locale, "kontakt"), id: "kontakt", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(y > 8);
      let id = "";
      document.querySelectorAll("section[id]").forEach((section) => {
        const el = section as HTMLElement;
        if (y >= el.offsetTop - 120) id = el.id;
      });
      setCurrent(id);
    };
    onScroll();
    setNavReady(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] h-[var(--nav-h)] border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-line bg-[rgba(246,245,240,0.97)] backdrop-blur-[16px]"
          : "border-transparent bg-bg/80 backdrop-blur-[8px]"
      }`}
    >
      <nav
        className="mx-auto flex h-full max-w-[var(--content-max)] items-center justify-between gap-4 px-4 sm:px-6"
        aria-label={t.nav.ariaNav}
      >
        <Link
          href={homeRoutes[locale]}
          className="flex shrink-0 items-center no-underline"
          onClick={() => setOpen(false)}
          aria-label="Ubytování u Holoubka"
        >
          <BrandLogo />
        </Link>

        <ul className={`nav-menu flex list-none items-center gap-1 lg:gap-2 xl:gap-2.5 ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <li key={link.id} className={link.mobileOnly ? "lg:hidden" : undefined}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-[6px] px-3 py-2.5 text-[13px] font-medium whitespace-nowrap no-underline transition duration-200 xl:px-3.5 xl:text-sm ${
                  navReady && current === link.id ? "text-accent" : "text-mid hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li className="lg:hidden">
            <a
              href={PHONE_HREF}
              onClick={() => setOpen(false)}
              aria-label={`${t.nav.call} ${PHONE_LABEL}`}
              className="inline-flex items-center justify-center gap-2 rounded-[6px] px-3 py-2.5 text-[13px] font-semibold text-accent no-underline"
            >
              <PhoneIcon />
              <span>{t.nav.call}</span>
            </a>
          </li>

          <li>
            <a
              href={PREVIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="nav-cta ml-0 inline-flex items-center justify-center gap-2 rounded-[6px] bg-accent px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-lt lg:ml-3 lg:px-5 lg:py-2.5"
            >
              <span>{t.hero.ctaPrevio}</span>
            </a>
          </li>

          <li className="hidden lg:list-item">
            <a
              href={PHONE_HREF}
              aria-label={`${t.nav.call} ${PHONE_LABEL}`}
              className="ml-1 inline-flex items-center justify-center gap-1.5 rounded-[6px] px-3 py-2.5 text-sm font-semibold text-accent no-underline transition-colors hover:text-accent-lt"
            >
              <PhoneIcon />
              <span className="hidden xl:inline">{PHONE_LABEL}</span>
              <span className="xl:hidden">{t.nav.call}</span>
            </a>
          </li>
        </ul>

        <button
          type="button"
          className={`menu-toggle -mr-1 flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] border-0 bg-transparent p-0 lg:hidden ${open ? "is-open" : ""}`}
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {[0, 1, 2].map((i) => (
            <span key={i} className="block h-0.5 w-6 rounded-sm bg-ink" />
          ))}
        </button>
      </nav>
    </header>
  );
}
