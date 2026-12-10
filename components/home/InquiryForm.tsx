"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  getDict,
  MAX_GUESTS,
  PHONE_HREF,
  PHONE_LABEL,
  PREVIO_URL,
  PRIVACY_PATH,
  WHATSAPP_NUMBER,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

function todayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

type Status =
  | "idle"
  | "sending"
  | "success"
  | "whatsapp"
  | "validation"
  | "dateError"
  | "sendError";

const FETCH_TIMEOUT_MS = 12_000;

function buildWhatsAppHref(fields: {
  name: string;
  email: string;
  phone: string;
  arrival: string;
  departure: string;
  guests: number;
  message: string;
}) {
  const text = [
    "Dobrý den, poptávka termínu u Holoubka:",
    `Jméno: ${fields.name}`,
    `E-mail: ${fields.email}`,
    `Telefon: ${fields.phone}`,
    `Příjezd: ${fields.arrival}`,
    `Odjezd: ${fields.departure}`,
    `Počet osob: ${fields.guests}`,
    fields.message ? `Poznámka: ${fields.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

async function fetchWithTimeout(input: RequestInfo | URL, init: RequestInit = {}) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

export function InquiryForm({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("website") ?? "").trim()) {
      setStatus("success");
      form.reset();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const arrival = String(data.get("arrival") ?? "").trim();
    const departure = String(data.get("departure") ?? "").trim();
    const guests = Number(data.get("guests") ?? 0);
    const message = String(data.get("message") ?? "").trim();
    const gdpr = data.get("gdpr") === "on";

    if (
      !name ||
      !email ||
      !phone ||
      !arrival ||
      !departure ||
      !guests ||
      guests < 1 ||
      guests > MAX_GUESTS ||
      !gdpr
    ) {
      setStatus("validation");
      return;
    }

    if (departure <= arrival) {
      setStatus("dateError");
      return;
    }

    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
    const payload = { name, email, phone, arrival, departure, guests, message, locale };

    setStatus("sending");

    try {
      if (web3Key) {
        const res = await fetchWithTimeout("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Poptávka Ubytování u Holoubka: ${arrival} - ${departure} (${guests} os.)`,
            from_name: name,
            replyto: email,
            ...payload,
            botcheck: "",
          }),
        });
        const json = (await res.json()) as { success?: boolean };
        if (!res.ok || !json.success) throw new Error("Web3Forms failed");
        setStatus("success");
        form.reset();
        return;
      }

      if (endpoint) {
        const res = await fetchWithTimeout(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus("success");
        form.reset();
        return;
      }

      // Bez e-mailové služby: otevře WhatsApp s vyplněnou poptávkou (funguje i na GH Pages).
      window.location.href = buildWhatsAppHref(payload);
      setStatus("whatsapp");
      form.reset();
    } catch {
      setStatus("sendError");
    }
  }

  const labelClass = "block text-[12px] font-semibold tracking-[0.04em] text-mid uppercase";
  const inputClass =
    "mt-2 w-full rounded-[6px] border border-line bg-bg px-3.5 py-3 text-[16px] text-ink outline-none transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_3px_rgba(36,77,54,0.12)] sm:text-[15px]";
  const minDate = todayIsoDate();

  return (
    <form id="poptavka" onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <label className={labelClass}>
          {f.name}
          <input type="text" name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className={labelClass}>
          {f.email}
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          {f.phone}
          <input
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            inputMode="tel"
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <label className={labelClass}>
          {f.arrival}
          <input type="date" name="arrival" min={minDate} required className={inputClass} />
        </label>
        <label className={labelClass}>
          {f.departure}
          <input type="date" name="departure" min={minDate} required className={inputClass} />
        </label>
        <label className={labelClass}>
          {f.guests}
          <input
            type="number"
            name="guests"
            min={1}
            max={MAX_GUESTS}
            required
            className={inputClass}
          />
        </label>
      </div>

      <label className={labelClass}>
        {f.message}
        <textarea name="message" rows={4} className={`${inputClass} min-h-[7rem] resize-y`} />
      </label>

      <label className="flex items-start gap-3 text-[14px] leading-snug text-mid">
        <input
          type="checkbox"
          name="gdpr"
          required
          className="mt-0.5 size-4 shrink-0 accent-[var(--color-accent)]"
        />
        <span>
          {f.gdpr}{" "}
          <Link
            href={PRIVACY_PATH}
            className="font-semibold text-accent underline-offset-2 hover:underline"
          >
            {f.gdprLink}
          </Link>
        </span>
      </label>

      <div aria-live="polite" className="text-[14px]">
        {status === "success" ? <p className="font-medium text-accent">{f.success}</p> : null}
        {status === "whatsapp" ? <p className="font-medium text-accent">{f.successWhatsapp}</p> : null}
        {status === "validation" ? <p className="text-red-700">{f.errorValidation}</p> : null}
        {status === "dateError" ? <p className="text-red-700">{f.errorDate}</p> : null}
        {status === "sendError" ? (
          <p className="text-red-700">
            {f.errorSend}{" "}
            <a href={PHONE_HREF} className="font-semibold underline">
              {PHONE_LABEL}
            </a>
            .
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-[6px] bg-accent px-[22px] py-[14px] text-[15px] font-semibold text-white transition-colors hover:bg-accent-lt disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? f.sending : f.submit}
      </button>

      <p className="text-[14px] leading-snug text-mid">
        <a
          href={PREVIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent underline-offset-2 hover:underline"
        >
          {f.altPrevio}
        </a>
        {" · "}
        <a href={PHONE_HREF} className="font-semibold text-accent underline-offset-2 hover:underline">
          {f.altCall} {PHONE_LABEL}
        </a>
      </p>
    </form>
  );
}
