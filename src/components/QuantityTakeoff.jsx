import { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { useLanguage } from "../i18n/useLanguage";

const EXCEL_URL =
  "/documents/construction-management/Quantity%20Report.xlsx";

const IMAGE_PATH = "/images/construction-management/quantity-takeoff/";

const calculationImageFiles = [
  "01-architectural-item-catalog.jpg",
  "02-structural-item-catalog.jpg",
  "03-rebar-calculation.jpg",
  "04-concrete-calculation.jpg",
  "05-shuttering-calculation.jpg",
];

export default function QuantityTakeoff() {
  const { t } = useLanguage();
  const q = t.viewers.qto;
  const [workbook, setWorkbook] = useState(null);
  const [activeSheet, setActiveSheet] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadExcel() {
      try {
        const response = await fetch(EXCEL_URL);

        if (!response.ok) {
          throw new Error("Excel file could not be found.");
        }

        const buffer = await response.arrayBuffer();
        const file = XLSX.read(new Uint8Array(buffer), {
          type: "array",
        });

        setWorkbook(file);
        setActiveSheet(file.SheetNames[0]);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadExcel();
  }, []);

  const rows = useMemo(() => {
    if (!workbook || !activeSheet) return [];

    return XLSX.utils.sheet_to_json(
      workbook.Sheets[activeSheet],
      {
        header: 1,
        defval: "",
        raw: false,
      }
    );
  }, [workbook, activeSheet]);

  const filteredRows = useMemo(() => {
    if (!search.trim()) return rows;

    const query = search.toLowerCase();

    return rows.filter((row) =>
      row.some((cell) =>
        String(cell).toLowerCase().includes(query)
      )
    );
  }, [rows, search]);

  return (
    <section className="mt-14 space-y-10">

      {/* Methodology */}
      <div>
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            {q.eyebrow}
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-white">
            {q.title}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-6">
          <h3 className="mb-3 text-lg font-semibold text-white">
            {q.methodologyTitle}
          </h3>

          <div className="space-y-3 text-sm leading-7 text-slate-300">
            {q.methodologyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Calculation Screenshots */}
      <div>
        <div className="mb-5">
          <h3 className="text-xl font-semibold text-white">
            {q.workflowTitle}
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            {q.workflowSubtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {calculationImageFiles.map((image, index) => {
            const item = q.images[index];
            return (
              <div
                key={image}
                className={`overflow-hidden rounded-xl border border-slate-700 bg-slate-900 ${
                  index === 4 ? "md:col-span-2" : ""
                }`}
              >
                <div className="bg-slate-800">
                  <img
                    src={`${IMAGE_PATH}${image}`}
                    alt={item.title}
                    className="h-auto w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <div className="p-4">
                  <h4 className="font-medium text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Excel Visualiser */}
      <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-white">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              {q.reportEyebrow}
            </p>

            <h3 className="mt-2 text-xl font-semibold">
              {q.reportTitle}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              {q.reportSubtitle}
            </p>
          </div>

          <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
            {q.badge}
          </span>
        </div>

        {loading ? (
          <p className="p-8 text-center text-slate-300">
            {q.loading}
          </p>
        ) : error ? (
          <p className="p-8 text-red-300">
            {q.errorPrefix} {error}
          </p>
        ) : (
          <>
            <div className="flex gap-2 overflow-x-auto border-b border-slate-700 px-4 py-3">
              {workbook.SheetNames.map((sheetName) => (
                <button
                  key={sheetName}
                  type="button"
                  onClick={() => {
                    setActiveSheet(sheetName);
                    setSearch("");
                  }}
                  className={`shrink-0 rounded-lg px-4 py-2 text-sm transition ${
                    activeSheet === sheetName
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {sheetName}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-4">
              <div>
                <p className="font-medium text-slate-200">
                  {activeSheet}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {filteredRows.length} {q.rowsDisplayed}
                </p>
              </div>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={q.searchPlaceholder}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500 sm:w-72"
              />
            </div>

            <div className="max-h-[650px] overflow-auto">
              {filteredRows.length > 0 ? (
                <table className="min-w-max border-collapse text-left text-xs">
                  <tbody>
                    {filteredRows.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className={
                          rowIndex === 0
                            ? "sticky top-0 z-10 bg-slate-800 font-semibold text-blue-200"
                            : "border-t border-slate-800 text-slate-300 hover:bg-slate-800/70"
                        }
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="whitespace-nowrap border-r border-slate-800 px-4 py-3"
                          >
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="p-8 text-center text-sm text-slate-500">
                  {q.noData}
                </p>
              )}
            </div>
          </>
        )}

        <div className="border-t border-slate-800 px-5 py-3 text-xs text-slate-500">
          {q.source}
        </div>
      </div>
    </section>
  );
}