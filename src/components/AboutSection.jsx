import { useLanguage } from "../i18n/useLanguage";

export default function AboutSection() {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <section
      id="about"
      className="border-y border-white/10 bg-[#0e171d] px-5 py-16 text-white md:px-10 md:py-20 lg:px-14"
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5ba8c5]">
        {about.eyebrow}
      </p>

      <div className="mt-8 grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Profile Photo */}
        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden border border-white/15">
            <img
              src="/images/profile/cihan-ay.jpg"
              alt={about.profileAlt}
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="mt-5 text-2xl font-medium tracking-tight">Cihan Ay</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#5ba8c5]">
            {about.roleTag}
          </p>
        </div>

        {/* About Text */}
        <div>
          <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-[-0.05em] md:text-5xl">
            {about.heading}
          </h2>

          <div className="mt-7 max-w-2xl space-y-4 text-sm leading-8 text-white/70">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-[#5ba8c5]">
                {about.cards.bachelorLabel}
              </p>
              <p className="mt-2 text-sm font-medium">
                {about.cards.bachelorTitle}
              </p>
              <p className="text-xs text-white/50">
                {about.cards.bachelorPlace}
              </p>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-widest text-[#5ba8c5]">
                {about.cards.masterLabel}
              </p>
              <p className="mt-2 text-sm font-medium">
                {about.cards.masterTitle}
              </p>
              <p className="text-xs text-white/50">{about.cards.masterPlace}</p>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-widest text-[#5ba8c5]">
                {about.cards.practiceLabel}
              </p>
              <p className="mt-2 text-sm font-medium">
                {about.cards.practiceTitle}
              </p>
              <p className="text-xs text-white/50">
                {about.cards.practicePlace}
              </p>
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-widest text-[#5ba8c5]">
                {about.cards.researchLabel}
              </p>
              <p className="mt-2 text-sm font-medium">
                {about.cards.researchTitle}
              </p>
              <p className="text-xs text-white/50">
                {about.cards.researchPlace}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
