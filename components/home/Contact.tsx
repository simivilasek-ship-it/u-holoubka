import type { ReactNode } from "react";
import { InquiryForm } from "@/components/home/InquiryForm";
import {
  ADDRESS_FULL,
  EMAIL,
  EMAIL_HREF,
  getDict,
  PHONE_HREF,
  PHONE_LABEL,
  PREVIO_URL,
  whatsappHref,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2Z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" />
    </svg>
  );
}

function IconChat() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2Zm0 14H5.17L4 17.17V4h16v12Z" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
    </svg>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3.5 rounded-[6px] border border-line bg-card px-4 py-3.5">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="m-0 text-[11px] font-semibold tracking-[0.08em] text-soft uppercase">
          {label}
        </p>
        <div className="mt-1 text-[15px] leading-snug font-semibold text-dark">{children}</div>
      </div>
    </div>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="kontakt"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-bg py-20 md:py-32"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
          <div>
            <h2
              id="contact-heading"
              className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
            >
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-[28rem] text-[17px] leading-[1.65] text-mid">
              {t.contact.intro}
            </p>

            <div className="mt-9 flex flex-col gap-3">
              <ContactRow icon={<IconPhone />} label={t.contact.phoneLabel}>
                <a
                  href={PHONE_HREF}
                  className="inline-block text-[26px] leading-none font-semibold tracking-tight text-dark no-underline transition hover:text-accent md:text-[30px]"
                >
                  {PHONE_LABEL}
                </a>
              </ContactRow>

              <ContactRow icon={<IconChat />} label={t.contact.whatsappLabel}>
                <a
                  href={whatsappHref(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark no-underline transition hover:text-accent"
                >
                  {PHONE_LABEL}
                </a>
              </ContactRow>

              <ContactRow icon={<IconMail />} label={t.contact.emailLabel}>
                <a
                  href={EMAIL_HREF}
                  className="break-all text-dark no-underline transition hover:text-accent"
                >
                  {EMAIL}
                </a>
              </ContactRow>

              <ContactRow icon={<IconPin />} label={t.contact.addressLabel}>
                <p className="m-0 text-pretty">{ADDRESS_FULL}</p>
              </ContactRow>
            </div>
          </div>

          <div className="rounded-[6px] border border-line bg-card p-6 shadow-[0_10px_32px_rgba(30,36,33,0.07)] sm:p-8">
            <h3 className="m-0 text-[1.35rem] leading-tight font-bold text-dark">
              {t.contact.formTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-snug text-mid">{t.contact.formLead}</p>
            <p className="mt-3 text-[14px]">
              <a
                href={PREVIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline-offset-2 hover:underline"
              >
                {t.contact.form.altPrevio}
              </a>
            </p>
            <div className="mt-6">
              <InquiryForm locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
