import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  ADDRESS_FULL,
  EMAIL,
  EMAIL_HREF,
  getDict,
  OPERATOR_ICO,
  OPERATOR_NAME,
  PHONE_HREF,
  PHONE_LABEL,
} from "@/lib/content";
import { buildSiteMetadata, SITE_NAME, SITE_URL } from "@/lib/site";

const base = buildSiteMetadata("cs");

export const metadata = {
  ...base,
  title: `Ochrana osobních údajů | ${SITE_NAME}`,
  description:
    "Jak Penzion Pasohlávky s.r.o. zpracovává osobní údaje z poptávek a komunikace s hosty Ubytování u Holoubka.",
  alternates: {
    canonical: "/ochrana-udaju/",
    languages: { "cs-CZ": "/ochrana-udaju/" },
  },
  openGraph: {
    ...base.openGraph,
    url: `${SITE_URL}/ochrana-udaju/`,
    title: `Ochrana osobních údajů | ${SITE_NAME}`,
    description:
      "Jak Penzion Pasohlávky s.r.o. zpracovává osobní údaje z poptávek a komunikace s hosty Ubytování u Holoubka.",
  },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  const t = getDict("cs");
  const p = t.privacy;

  return (
    <>
      <Header locale="cs" />
      <main className="min-h-screen bg-bg px-4 pt-[calc(var(--nav-h)+2rem)] pb-20 sm:px-6 md:pb-28">
        <article className="mx-auto max-w-[40rem]">
          <p className="m-0 text-[12px] font-semibold tracking-[0.08em] text-soft uppercase">
            {p.updated}
          </p>
          <h1 className="mt-3 text-[32px] leading-[1.1] font-bold text-dark md:text-[40px]">
            {p.title}
          </h1>
          <p className="mt-5 text-[17px] leading-[1.65] text-mid">{p.intro}</p>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-dark">{p.controllerTitle}</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-mid">
              {OPERATOR_NAME}, IČO: {OPERATOR_ICO}
              <br />
              {ADDRESS_FULL}
              <br />
              <a href={EMAIL_HREF} className="text-accent no-underline hover:underline">
                {EMAIL}
              </a>
              {", "}
              <a href={PHONE_HREF} className="text-accent no-underline hover:underline">
                {PHONE_LABEL}
              </a>
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-dark">{p.purposeTitle}</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-mid">{p.purposeBody}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-dark">{p.legalTitle}</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-mid">{p.legalBody}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-dark">{p.retentionTitle}</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-mid">{p.retentionBody}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-dark">{p.rightsTitle}</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-mid">{p.rightsBody}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-dark">{p.contactTitle}</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-mid">
              <a href={EMAIL_HREF} className="text-accent no-underline hover:underline">
                {EMAIL}
              </a>
            </p>
          </section>

          <p className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-[6px] bg-accent px-5 py-3 text-[15px] font-semibold text-white no-underline hover:bg-accent-lt"
            >
              {p.back}
            </Link>
          </p>
        </article>
      </main>
      <Footer locale="cs" />
    </>
  );
}
