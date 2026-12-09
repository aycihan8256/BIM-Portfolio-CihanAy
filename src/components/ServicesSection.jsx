import { useLanguage } from "../i18n/useLanguage";

export default function ServicesSection() {
  const { t } = useLanguage();
  const { services } = t;

  return (
    <section
      id="services"
      className="border-y border-black/10 px-5 py-16 dark:border-white/10 md:px-10 md:py-20 lg:px-14"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4d9ab8]">
            {services.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-[-0.06em] md:text-5xl">
            {services.title}
          </h2>
        </div>

        <p className="max-w-md text-xs leading-6 text-black/55 dark:text-white/55">
          {services.subtitle}
        </p>
      </div>

      <div className="mt-10 grid gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
        {services.categories.map((category) => (
          <article
            key={category.code}
            className="flex flex-col justify-between border-t border-black/15 py-6 pr-5 dark:border-white/15 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
          >
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#4d9ab8]">
                {category.code} / {category.number}
              </p>

              <h3 className="mt-4 text-xl font-medium leading-snug tracking-[-0.03em]">
                {category.title}
              </h3>

              <ul className="mt-5 space-y-2.5 text-xs leading-5 text-black/65 dark:text-white/65">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#5ba8c5]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-7 text-[8px] font-bold uppercase tracking-[0.16em] text-[#4d9ab8]">
              {category.tag}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
