import { TodoComment } from "@/components/TodoComment";
import { CONDITIONS_ROWS, getDict } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function Conditions({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="podminky"
      aria-labelledby="conditions-heading"
      className="border-t border-line bg-bg py-20 md:py-28"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-4 sm:px-6">
        <div className="max-w-[36rem]">
          <h2
            id="conditions-heading"
            className="text-[30px] leading-[1.1] font-bold text-dark md:text-[36px]"
          >
            {t.conditions.title}
          </h2>
          <p className="mt-3 text-[17px] leading-[1.65] text-mid">
            {t.conditions.subtitle}
          </p>
        </div>

        <dl className="mt-8 m-0 max-w-[40rem]">
          {CONDITIONS_ROWS.map((row) => (
            <div
              key={row.label.cs}
              className="flex flex-col gap-0.5 border-b border-line py-3.5 first:pt-0 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <dt className="text-[15px] text-soft">{row.label[locale]}</dt>
              <dd className="m-0 text-[15px] font-semibold text-dark sm:text-right">
                {row.value[locale]}
                {row.todo ? <TodoComment text={row.todo} /> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
