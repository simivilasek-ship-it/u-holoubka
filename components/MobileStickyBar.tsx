"use client";

import { useEffect, useState } from "react";
import { getDict, PHONE_HREF, PHONE_LABEL, PREVIO_URL } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function MobileStickyBar({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById("kontakt"),
      document.getElementById("uvod"),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHidden(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="region"
      aria-label={t.sticky.ariaLabel}
      aria-hidden={hidden}
      className={`fixed inset-x-0 bottom-0 z-[900] border-t border-line bg-[rgba(246,245,240,0.97)] px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] backdrop-blur-[14px] transition-[opacity,transform] duration-300 max-lg:block lg:hidden ${
        hidden ? "pointer-events-none translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto grid max-w-[var(--content-max)] grid-cols-2 gap-2.5">
        <a
          href={PHONE_HREF}
          tabIndex={hidden ? -1 : undefined}
          aria-label={`${t.sticky.call} ${PHONE_LABEL}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-dark bg-transparent px-3 text-[14px] font-semibold text-dark no-underline"
        >
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
            <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
          </svg>
          {t.sticky.call}
        </a>
        <a
          href={PREVIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : undefined}
          className="inline-flex min-h-12 items-center justify-center rounded-[6px] bg-accent px-3 text-[14px] font-semibold text-white no-underline"
        >
          {t.sticky.book}
        </a>
      </div>
    </div>
  );
}
