import { useMemo, useState } from "react";
import { useLanguage } from "./i18n/useLanguage";
import LanguageSelector from "./components/LanguageSelector";
import CollaborationSection from "./components/CollaborationSection";
import ServicesSection from "./components/ServicesSection";
import SoftwareToolsSection from "./components/SoftwareToolsSection";
import AboutSection from "./components/AboutSection";
import IfcViewer from "./components/IfcViewer";
import PassiveHouseGallery from "./components/PassiveHouseGallery";
import ClashDetection from "./components/ClashDetection";
import QuantityTakeoff from "./components/QuantityTakeoff";
import ScheduleViewer from "./components/ScheduleViewer";
import PlanningVisualizer from "./components/PlanningVisualizer";

const PROJECT_META = [
  {
    id: "integrated-bim-construction-management",
    number: "01",
    categoryKey: "construction-management",
    image: "/images/construction-management/cover.jpg",
  },
  {
    id: "bim-information-openbim",
    number: "02",
    categoryKey: "openbim",
    image: "/images/integrated-bim/cover.jpg",
  },
  {
    id: "multidisciplinary-bim-4d",
    number: "03",
    categoryKey: "bim-4d",
    image: "/images/parametric-wall-panel/cover.jpg",
  },
  {
    id: "architectural-technical-documentation",
    number: "04",
    categoryKey: "technical-documentation",
    image: "/images/passive-house-ankara/cover.jpg",
  },
];

const FILTER_KEYS = [
  "all",
  "construction-management",
  "openbim",
  "bim-4d",
  "technical-documentation",
];

function ProjectCard({ project, fallbackLabel, onOpen }) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      className="group relative min-h-[340px] overflow-hidden bg-[#dce7eb] text-left sm:min-h-[400px]"
    >
      {!failed ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[#dce7eb] text-[#526d7a] dark:bg-[#1a2a33] dark:text-[#b5cbd4]">
          <div className="text-center">
            <div className="text-5xl font-light">{project.number}</div>
            <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.2em]">
              {fallbackLabel}
            </p>
            <p className="mt-1 text-[9px]">{project.image}</p>
          </div>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#061016]/95 via-[#061016]/20 to-transparent" />

      <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-white">
        <span>{project.number}</span>
        <span className="h-px w-6 bg-white/60" />
        <span>{project.year}</span>
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white md:inset-x-7 md:bottom-7">
        <div>
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#91d2e7]">
            {project.category}
          </p>
          <h3 className="max-w-xl text-2xl font-medium leading-tight tracking-[-0.05em] md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 max-w-xl text-xs leading-5 text-white/75">
            {project.summary}
          </p>
        </div>

        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/55 transition group-hover:border-[#5ba8c5] group-hover:bg-[#5ba8c5] group-hover:text-[#071116]">
          ↗
        </span>
      </div>
    </button>
  );
}

function ProjectDetail({ project, labels, onClose }) {
  if (!project) return null;

  const blocks = [
    [labels.blocks.problem, project.problem],
    [labels.blocks.contribution, project.contribution],
    [labels.blocks.workflow, project.workflow],
    [labels.blocks.result, project.result],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#05090c]/90 p-3 backdrop-blur-sm md:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="relative my-2 max-h-[calc(100vh-1.5rem)] w-full max-w-5xl overflow-y-auto border border-white/15 bg-[#101a20] p-5 text-white md:my-0 md:max-h-[calc(100vh-2.5rem)] md:p-8"
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 border border-white/25 px-3 py-2 text-[10px] uppercase tracking-widest transition hover:border-[#5ba8c5]"
        >
          {labels.close}
        </button>

        <p className="text-[10px] font-bold tracking-[0.2em] text-[#91d2e7]">
          {project.number} / {project.category} / {project.year}
        </p>

        <h2 className="mt-5 max-w-3xl pr-16 text-3xl font-medium tracking-[-0.055em] md:text-5xl">
          {project.title}
        </h2>

        <p className="mt-3 text-xs text-white/45">{project.context}</p>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70">
          {project.summary}
        </p>

        {/* IFC Viewer - Projects 01, 02 and 03 */}
        {["01", "02", "03"].includes(project.number) && (
          <IfcViewer
            key={project.id}
            projectId={
              project.number === "01"
                ? "construction-management"
                : project.number === "02"
                  ? "integrated-bim"
                  : "parametric-wall-panel"
            }
          />
        )}

        {/* Construction Management modules - Project 01 only */}
        {project.number === "01" && <ClashDetection />}
        {project.number === "01" && <QuantityTakeoff />}
        {project.number === "01" && <PlanningVisualizer />}
        {project.number === "01" && <ScheduleViewer />}

        {/* PDF Gallery - Project 04 */}
        {project.number === "04" && <PassiveHouseGallery />}

        <div className="mt-7 border-y border-white/15 py-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#91d2e7]">
            {labels.softwareLabel}
          </p>
          <p className="mt-2 text-sm text-white/75">{project.tools}</p>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {blocks.map(([heading, text]) => (
            <div key={heading}>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#91d2e7]">
                {heading}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-white/15 pt-5">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#91d2e7]">
            {labels.evidenceLabel}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.evidence.map((item) => (
              <span
                key={item}
                className="border border-white/20 px-3 py-2 text-xs text-white/70"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-6 border-l-2 border-[#5ba8c5] pl-3 text-xs leading-5 text-white/55">
          {project.status}
        </p>
      </section>
    </div>
  );
}

export default function App() {
  const { t } = useLanguage();
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const projects = useMemo(
    () =>
      PROJECT_META.map((meta) => ({
        ...meta,
        ...t.portfolio.projects[meta.id],
      })),
    [t]
  );

  const shown = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.categoryKey === filter),
    [filter, projects]
  );

  const activeProject = useMemo(
    () => projects.find((project) => project.id === activeId) || null,
    [projects, activeId]
  );

  const navLinks = [
    { href: "#collaboration", label: t.nav.collaboration },
    { href: "#services", label: t.nav.services },
    { href: "#work", label: t.nav.projects },
    { href: "#tools", label: t.nav.tools },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <main className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-[#f3f4f2] text-[#17232b] transition-colors dark:bg-[#0b1115] dark:text-[#eef2f3]">
        <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f3f4f2]/90 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1115]/90">
          <div className="flex items-center justify-between gap-3 px-5 py-4 md:px-10 lg:px-14">
            <a
              href="#top"
              className="shrink-0 text-lg font-bold tracking-[-0.06em]"
            >
              Cihan Ay<span className="text-[#5ba8c5]">.</span>
            </a>

            <nav className="hidden items-center gap-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-black/60 dark:text-white/60 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#4d9ab8] dark:hover:text-[#5ba8c5]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <LanguageSelector />

              <button
                type="button"
                onClick={() => setDark(!dark)}
                className="rounded-full border border-black/15 px-3 py-2 text-[9px] font-bold uppercase dark:border-white/20"
              >
                {dark ? t.nav.lightMode : t.nav.darkMode}
              </button>

              <a
                href="#contact"
                className="hidden rounded-full bg-[#5ba8c5] px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#071116] transition hover:bg-[#71b8d3] sm:inline-flex"
              >
                {t.nav.cta} ↗
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-expanded={mobileMenuOpen}
                className="rounded-full border border-black/15 px-3 py-2 text-[9px] font-bold uppercase dark:border-white/20 lg:hidden"
              >
                {mobileMenuOpen ? t.nav.closeMenu : t.nav.menu}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="border-t border-black/10 px-5 py-4 dark:border-white/10 md:px-10 lg:hidden">
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-black/70 dark:text-white/70">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 transition-colors hover:text-[#4d9ab8] dark:hover:text-[#5ba8c5]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </header>

        {/* Hero Section */}
        <section
          id="top"
          className="px-5 pb-16 pt-16 md:px-10 md:py-24 lg:px-14"
        >
          <div className="grid gap-10 lg:grid-cols-[1.35fr_.65fr] lg:items-end">
            <div>
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#4d9ab8]">
                {t.hero.eyebrow}
              </p>
              <h1 className="text-[clamp(3.2rem,8.3vw,8.2rem)] font-medium leading-[.88] tracking-[-.075em]">
                {t.hero.headlineLine1}
                <br />
                <span className="text-[#5ba8c5]">{t.hero.headlineLine2}</span>
              </h1>
            </div>

            <div className="max-w-md lg:justify-self-end">
              <p className="text-sm leading-7 text-black/65 dark:text-white/65">
                {t.hero.description}
              </p>
              <a
                href="#work"
                className="mt-6 inline-flex border-b border-[#5ba8c5] pb-2 text-[10px] font-bold uppercase tracking-[.18em] transition hover:text-[#4d9ab8] dark:hover:text-[#91d2e7]"
              >
                {t.hero.cta} ↗
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 border-t border-black/10 pt-5 dark:border-white/10 sm:grid-cols-4">
            {t.hero.highlights.map((label, index) => (
              <div key={label}>
                <p className="text-[9px] font-bold text-[#4d9ab8]">
                  0{index + 1}
                </p>
                <p className="mt-2 text-xs font-medium">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Project-Based Collaboration Section */}
        <CollaborationSection />

        {/* Services Section */}
        <ServicesSection />

        {/* Portfolio Projects Section */}
        <section id="work" className="px-3 py-16 md:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 px-2 md:flex-row md:items-end md:px-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#4d9ab8]">
                {t.portfolio.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-[-.06em] md:text-5xl">
                {t.portfolio.title}
              </h2>
              <p className="mt-3 max-w-xl text-xs leading-6 text-black/55 dark:text-white/55">
                {t.portfolio.subtitle}
              </p>
            </div>
            <p className="text-[9px] uppercase tracking-[.16em] text-black/45 dark:text-white/45">
              {projects.length} {t.portfolio.countLabel}
            </p>
          </div>

          <div className="mb-5 mt-6 flex flex-wrap gap-2 px-2 md:px-4">
            {FILTER_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full border px-4 py-2.5 text-[9px] font-bold uppercase tracking-[.1em] transition-colors ${
                  filter === key
                    ? "border-[#5ba8c5] bg-[#5ba8c5] text-[#071116]"
                    : "border-black/15 text-black/60 hover:border-[#5ba8c5]/60 dark:border-white/20 dark:text-white/65"
                }`}
              >
                {t.portfolio.filters[key]}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:gap-4">
            {shown.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                fallbackLabel={t.portfolio.imageFallback}
                onOpen={setActiveId}
              />
            ))}
          </div>
        </section>

        {/* Software & Tools Section */}
        <SoftwareToolsSection />

        {/* About Section */}
        <AboutSection />

        {/* Contact & Footer Section */}
        <footer
          id="contact"
          className="bg-[#e7eef0] px-5 py-16 text-[#17232b] dark:bg-[#111d24] dark:text-[#eef2f3] md:px-10 lg:px-14"
        >
          <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#4d9ab8]">
            {t.contact.eyebrow}
          </p>

          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="text-5xl font-medium leading-[.95] tracking-[-.07em] md:text-7xl">
                {t.contact.headingLine1}
                <br />
                {t.contact.headingLine2}
                <span className="text-[#5ba8c5]">.</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-black/65 dark:text-white/65">
                {t.contact.description}
              </p>
            </div>

            <div className="text-sm leading-7 md:text-right">
              <a
                className="underline decoration-[#5ba8c5] underline-offset-4"
                href="mailto:aycihann8256@gmail.com"
              >
                aycihann8256@gmail.com
              </a>

              <a
                className="mt-3 block underline decoration-[#5ba8c5] underline-offset-4"
                href="https://www.linkedin.com/in/cihanay/"
                target="_blank"
                rel="noreferrer"
              >
                {t.contact.linkedinLabel}
              </a>

              <p className="mt-3 text-xs opacity-60">
                {t.contact.availability}
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-black/10 pt-5 text-[9px] uppercase tracking-[.16em] opacity-45 dark:border-white/10">
            {t.contact.copyright}
          </div>
        </footer>

        <ProjectDetail
          project={activeProject}
          labels={t.portfolio}
          onClose={() => setActiveId(null)}
        />
      </div>
    </main>
  );
}
