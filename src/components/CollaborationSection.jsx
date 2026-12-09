import { useLanguage } from "../i18n/useLanguage";

export default function CollaborationSection() {
  const { t } = useLanguage();
  const { collaboration } = t;

  return (
    <section
      id="collaboration"
      className="border-t border-black/10 bg-[#eaeff1]/70 px-5 py-16 dark:border-white/10 dark:bg-[#0e171d] md:px-10 md:py-20 lg:px-14"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4d9ab8] dark:text-[#5ba8c5]">
            {collaboration.eyebrow}
          </p>

          <h2 className="mt-3 max-w-2xl text-3xl font-medium leading-[1.02] tracking-[-0.055em] md:text-5xl">
            {collaboration.title}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-black/65 dark:text-white/65">
            {collaboration.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#5ba8c5] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#071116] transition hover:bg-[#71b8d3]"
            >
              {collaboration.cta} <span aria-hidden="true">↗</span>
            </a>

            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-black/45 dark:text-white/45">
              {collaboration.badge}
            </span>
          </div>
        </div>

        <div className="border-t border-black/10 pt-6 dark:border-white/10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#4d9ab8] dark:text-[#5ba8c5]">
            {collaboration.servicesLabel}
          </p>

          <ul className="mt-4 divide-y divide-black/10 dark:divide-white/10">
            {collaboration.services.map((service, index) => (
              <li
                key={service}
                className="flex items-baseline gap-4 py-3.5 text-sm font-medium"
              >
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#4d9ab8] dark:text-[#5ba8c5]">
                  0{index + 1}
                </span>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
