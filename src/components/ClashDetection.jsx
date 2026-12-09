import { useLanguage } from "../i18n/useLanguage";

const BASE = "/images/construction-management/clash-detection";

const structuralResults = [
  {
    test: "STR Floors – ARCH Walls",
    detected: 31,
    resolved: 31,
  },
  {
    test: "STR Columns – ARCH Floors",
    detected: 32,
    resolved: 32,
  },
  {
    test: "STR Walls – ARCH Floors",
    detected: 61,
    resolved: 61,
  },
];

const mepResults = [
  { test: "STR Floors – Mechanical", detected: 40, approved: 40 },
  { test: "ARCH Floors – Mechanical", detected: 39, approved: 39 },
  { test: "STR Floors – Plumbing", detected: 2, approved: 2 },
  { test: "ARCH Walls – Plumbing", detected: 40, approved: 40 },
];

function SectionHeading({ number, categoryLabel, title, description }) {
  return (
    <div className="mb-6 border-b border-white/15 pb-4">
      <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#91d2e7]">
        {number} / {categoryLabel}
      </p>
      <h4 className="mt-2 text-xl font-medium text-white md:text-2xl">
        {title}
      </h4>
      <p className="mt-2 max-w-3xl text-xs leading-6 text-white/55">
        {description}
      </p>
    </div>
  );
}

function ResultTable({ columns, rows, total, totalLabel, statusLabel }) {
  return (
    <div className="mt-5 overflow-x-auto border border-white/10">
      <table className="w-full min-w-[480px] text-left text-xs">
        <thead className="bg-white/[0.04] text-[9px] uppercase tracking-widest text-white/45">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-4 font-bold">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.test} className="border-t border-white/10 text-white/75">
              <td className="px-4 py-4">{row.test}</td>
              <td className="px-4 py-4">{row.detected}</td>
              <td className="px-4 py-4 text-[#91d2e7]">
                {row[statusLabel]}
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot className="border-t border-white/20 bg-white/[0.04] font-bold text-white">
          <tr>
            <td className="px-4 py-4">{totalLabel}</td>
            <td className="px-4 py-4">{total.detected}</td>
            <td className="px-4 py-4 text-[#91d2e7]">
              {total.status}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function EvidenceImage({ src, alt, caption, enlargeLabel, wide = false }) {
  return (
    <figure className="overflow-hidden border border-white/10 bg-[#142129]">
      <a href={`${BASE}/${src}`} target="_blank" rel="noreferrer">
        <img
          src={`${BASE}/${src}`}
          alt={alt}
          loading="lazy"
          className={`block w-full object-contain transition duration-500 hover:scale-[1.015] ${
            wide ? "max-h-[650px]" : "max-h-[480px]"
          }`}
        />
      </a>
      <figcaption className="border-t border-white/10 px-4 py-3 text-[10px] leading-5 text-white/50">
        {caption}
        <span className="ml-2 text-[#91d2e7]">{enlargeLabel}</span>
      </figcaption>
    </figure>
  );
}

export default function ClashDetection() {
  const { t } = useLanguage();
  const c = t.viewers.clash;

  return (
    <section className="mt-12 border-t border-white/15 pt-10">

      {/* HEADER */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#91d2e7]">
          {c.eyebrow}
        </p>

        <h3 className="mt-3 text-3xl font-medium tracking-[-.05em] text-white md:text-5xl">
          {c.title}
        </h3>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/55">
          {c.intro}
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {c.summary.map((item) => (
          <div
            key={item.label}
            className="border border-white/10 bg-[#142129] p-4 md:p-5"
          >
            <p className="text-2xl font-light text-[#91d2e7] md:text-3xl">
              {item.value}
            </p>
            <p className="mt-2 text-[9px] font-bold uppercase tracking-widest text-white">
              {item.label}
            </p>
            <p className="mt-1 text-[10px] text-white/40">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* METHODOLOGY */}
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {c.methodology.map((item) => (
          <div key={item.label} className="border border-white/10 p-5">
            <p className="text-[9px] uppercase tracking-widest text-[#91d2e7]">
              {item.label}
            </p>
            <p className="mt-2 text-sm font-medium text-white">{item.title}</p>
            <p className="mt-2 text-xs leading-6 text-white/50">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* CLASH MATRIX */}
      <div className="mt-14">
        <SectionHeading
          number="01"
          categoryLabel={c.clashAnalysis}
          title={c.sections.matrixTitle}
          description={c.sections.matrixDesc}
        />

        <EvidenceImage
          src="04-clash-detection-matrix.jpg"
          alt={c.sections.matrixTitle}
          caption={c.sections.matrixCaption}
          enlargeLabel={c.enlarge}
          wide
        />
      </div>

      {/* ARCHITECTURAL */}
      <div className="mt-14">
        <SectionHeading
          number="02"
          categoryLabel={c.clashAnalysis}
          title={c.sections.archTitle}
          description={c.sections.archDesc}
        />

        <EvidenceImage
          src="03-architectural-floor-wall-clashes.jpg"
          alt={c.sections.archTitle}
          caption={c.sections.archCaption}
          enlargeLabel={c.enlarge}
        />

        <ResultTable
          columns={[
            { key: "test", label: c.columns.test },
            { key: "detected", label: c.columns.detected },
            { key: "resolved", label: c.columns.resolved },
          ]}
          rows={[
            {
              test: "ARCH Floors – ARCH Walls",
              detected: 115,
              resolved: 115,
            },
          ]}
          total={{ detected: 115, status: 115 }}
          totalLabel={c.total}
          statusLabel="resolved"
        />

        <div className="mt-5 border-l-2 border-[#5ba8c5] bg-white/[0.03] p-5">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#91d2e7]">
            {c.sections.archResolutionLabel}
          </p>
          <p className="mt-2 text-xs leading-6 text-white/60">
            {c.sections.archResolutionText}
          </p>
        </div>
      </div>

      {/* STRUCTURAL */}
      <div className="mt-14">
        <SectionHeading
          number="03"
          categoryLabel={c.clashAnalysis}
          title={c.sections.strTitle}
          description={c.sections.strDesc}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <EvidenceImage
            src="01-structural-floor-wall-clashes.jpg"
            alt={c.sections.strCaption1}
            caption={c.sections.strCaption1}
            enlargeLabel={c.enlarge}
          />

          <EvidenceImage
            src="05-structural-columns-floor-clashes.jpg"
            alt={c.sections.strCaption2}
            caption={c.sections.strCaption2}
            enlargeLabel={c.enlarge}
          />
        </div>

        <ResultTable
          columns={[
            { key: "test", label: c.columns.test },
            { key: "detected", label: c.columns.detected },
            { key: "resolved", label: c.columns.resolved },
          ]}
          rows={structuralResults}
          total={{ detected: 124, status: 124 }}
          totalLabel={c.total}
          statusLabel="resolved"
        />

        <div className="mt-5 border-l-2 border-[#5ba8c5] bg-white/[0.03] p-5">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#91d2e7]">
            {c.sections.archResolutionLabel}
          </p>
          <p className="mt-2 text-xs leading-6 text-white/60">
            {c.sections.strResolutionText}
          </p>
        </div>
      </div>

      {/* MEP */}
      <div className="mt-14">
        <SectionHeading
          number="04"
          categoryLabel={c.clashAnalysis}
          title={c.sections.mepTitle}
          description={c.sections.mepDesc}
        />

        <ResultTable
          columns={[
            { key: "test", label: c.columns.test },
            { key: "detected", label: c.columns.detected },
            { key: "approved", label: c.columns.approved },
          ]}
          rows={mepResults}
          total={{ detected: 121, status: 121 }}
          totalLabel={c.total}
          statusLabel="approved"
        />

        <div className="mt-5 border-l-2 border-amber-400 bg-white/[0.03] p-5">
          <p className="text-[9px] font-bold uppercase tracking-widest text-amber-300">
            {c.sections.scopeLabel}
          </p>
          <p className="mt-2 text-xs leading-6 text-white/60">
            {c.sections.scopeText}
          </p>
        </div>
      </div>

      {/* CONCLUSION */}
      <div className="mt-10 border border-white/10 bg-[#142129] p-6 md:p-8">
        <p className="text-[9px] font-bold uppercase tracking-widest text-[#91d2e7]">
          {c.sections.outcomeLabel}
        </p>

        <h4 className="mt-3 text-2xl font-medium text-white">
          {c.sections.outcomeTitle}
        </h4>

        <p className="mt-4 max-w-3xl text-xs leading-7 text-white/55">
          {c.sections.outcomeText}
        </p>
      </div>

    </section>
  );
}