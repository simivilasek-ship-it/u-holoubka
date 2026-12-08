"use client";

import { useState } from "react";
import { TodoComment } from "@/components/TodoComment";
import { FAQ_ITEMS, getDict } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function Faq({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-line bg-bg py-20 md:py-32"
    >
      <div className="mx-auto max-w-[720px] px-4 sm:px-6">
        <div className="mb-8">
          <h2
            id="faq-heading"
            className="text-[30px] leading-[1.1] font-bold text-dark md:text-[40px]"
          >
            {t.faq.title}
          </h2>
          <p className="mt-3 text-[17px] leading-[1.65] text-mid">{t.faq.subtitle}</p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={item.q.cs}
                className={`rounded-[6px] border bg-card shadow-[0_2px_8px_rgba(30,36,33,0.05)] ${
                  isOpen ? "border-dark/35" : "border-line"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[6px] border-0 bg-transparent px-5 py-5 text-left text-base font-semibold text-dark sm:px-6"
                  >
                    <span>{item.q[locale]}</span>
                    <span
                      aria-hidden="true"
                      className={`flex size-8 shrink-0 items-center justify-center rounded-[6px] bg-bg-alt text-dark transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="size-4">
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-[15px] leading-[1.75] text-mid sm:px-6"
                >
                  {item.a[locale]}
                  {item.todo ? <TodoComment text={item.todo} /> : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
