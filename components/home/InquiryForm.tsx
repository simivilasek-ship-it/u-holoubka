"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  EMAIL,
  getDict,
  MAX_GUESTS,
  PHONE_HREF,
  PHONE_LABEL,
  PRIVACY_PATH,
} from "@/lib/content";
import type { Locale } from "@/lib/site";

/** FormSubmit: zdarma, bez registrace a bez předplatného. */
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${EMAIL}`;

type Status = "idle" | "sending" | "success" | "validation" | "dateError" | "sendError";

export function InquiryForm({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("_honey") ?? "").trim()) {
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

    setStatus("sending");

    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          arrival,
          departure,
          guests,
          message,
          _subject: "Poptávka termínu - U Holoubka",
          _replyto: email,
          _template: "table",
          _captcha: "false",
          _honey: "",
        }),
      });
      const json = (await res.json()) as { success?: string | boolean; message?: string };
      if (!res.ok || json.success === "false" || json.success === false) {
        throw new Error(json.message || "FormSubmit failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("sendError");
    }
  }

  const labelClass = "block text-[12px] font-semibold tracking-[0.04em] text-mid uppercase";
  const inputClass =
    "mt-2 w-full rounded-[6px] border border-line bg-bg px-3.5 py-3 text-[16px] text-ink outline-none transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_3px_rgba(36,77,54,0.12)] sm:text-[15px]";

  return (
    <form id="poptavka" onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="sr-only" aria-hidden="true">
        <label>
          Do not fill
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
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
          <input type="date" name="arrival" required className={inputClass} />
        </label>
        <label className={labelClass}>
          {f.departure}
          <input type="date" name="departure" required className={inputClass} />
        </label>
        <label className={labelClass}>
          {f.guests}
          <input
            type="number"
            name="guests"
            min={1}
            max={MAX_GUESTS}
            defaultValue={8}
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
    </form>
  );
}
