import { useLanguage } from "../i18n/useLanguage";

export default function SoftwareToolsSection() {
  const { t } = useLanguage();
  const { tools } = t;

  return (
    <section
      id="tools"
      className="border-t border-black/10 px-5 py-16 dark:border-white/10 md:px-10 md:py-20 lg:px-14"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4d9ab8]">
            {tools.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-[-0.06em] md:text-5xl">
            {tools.title}
          </h2>
        </div>

        <p className="max-w-md text-xs leading-6 text-black/55 dark:text-white/55">
          {tools.subtitle}
        </p>
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.items.map((tool, index) => (
          <div
            key={tool.name}
            className="border border-black/10 bg-black/[0.02] p-5 transition-colors hover:border-[#5ba8c5]/60 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-[#5ba8c5]/60"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-medium tracking-[-0.02em]">
                {tool.name}
              </h3>
              <span className="text-[9px] font-bold tracking-[0.18em] text-[#4d9ab8]">
                0{index + 1}
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-6 text-black/60 dark:text-white/60">
              {tool.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
