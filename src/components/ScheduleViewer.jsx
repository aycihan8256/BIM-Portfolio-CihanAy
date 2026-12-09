import { useState } from "react";
import { useLanguage } from "../i18n/useLanguage";

const schedules = [
  {
    id: "base",
    file: "/documents/construction-management/scheduling/BASE.pdf",
  },
  {
    id: "ev",
    file: "/documents/construction-management/scheduling/EV.pdf",
  },
  {
    id: "accelerated",
    file: "/documents/construction-management/scheduling/ACCELERATED.pdf",
  },
];

export default function ScheduleViewer() {
  const { t } = useLanguage();
  const s = t.viewers.schedule;
  const [activeId, setActiveId] = useState(schedules[0].id);

  const activeSchedule =
    schedules.find((item) => item.id === activeId) || schedules[0];
  const activeName = s.tabs[activeSchedule.id];

  return (
    <section className="mt-14 space-y-6">
      {/* Section heading */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          {s.eyebrow}
        </p>

        <h2 className="mt-2 text-2xl font-semibold text-white">
          {s.title}
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
          {s.intro}
        </p>
      </div>

      {/* PDF Viewer */}
      <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 px-5 py-4">
          <div>
            <h3 className="font-semibold text-white">
              {s.viewerTitle}
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              {s.viewerSubtitle}
            </p>
          </div>

          <a
            href={activeSchedule.file}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-600 px-3 py-2 text-xs text-slate-300 transition hover:bg-slate-800"
          >
            {s.openFullScreen}
          </a>
        </div>

        {/* Schedule tabs */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-700 p-3">
          {schedules.map((schedule) => (
            <button
              key={schedule.id}
              type="button"
              onClick={() => setActiveId(schedule.id)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm transition ${
                activeSchedule.id === schedule.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {s.tabs[schedule.id]}
            </button>
          ))}
        </div>

        {/* PDF frame */}
        <div className="h-[750px] bg-slate-800">
          <iframe
            key={activeSchedule.id}
            src={`${activeSchedule.file}#toolbar=1&navpanes=0&view=FitH`}
            title={activeName}
            className="h-full w-full border-0"
          />
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700 px-5 py-3 text-xs text-slate-500">
          {s.currentlyViewing} {activeName}
        </div>
      </div>
    </section>
  );
}