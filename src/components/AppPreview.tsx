import React, { useEffect, useState } from "react";
import { Activity, LineChart, Maximize2, NotebookPen, X } from "lucide-react";

declare const __AVAILABLE_SCREENSHOTS__: string[];
declare const __APP_VERSION__: string;

const ASSET_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.2.0";

type ScreenshotId = "deep-dive" | "screener" | "notepad";

interface ScreenshotItem {
  id: ScreenshotId;
  filename: string;
  label: string;
  shortLabel: string;
  market: string;
  src: string;
  windowTitle: string;
  caption: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ALL_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: "deep-dive",
    filename: "deep-dive.png",
    label: "Deep Dive · US (LLY)",
    shortLabel: "Deep Dive — US Market",
    market: "US · Fidelity",
    src: `/screenshots/deep-dive.png?v=${ASSET_VERSION}`,
    windowTitle: "Frogger — Deep Dive · Eli Lilly (LLY) · US Market",
    caption:
      "Composite action verdict, 1-row signal checklist, $250 risk sizing, 10-year valuation Z-score, Mansfield RS, and tabbed Setup & Macro charts.",
    icon: LineChart,
  },
  {
    id: "screener",
    filename: "screener.png",
    label: "Screener · India (Nifty 200)",
    shortLabel: "Screener — India NSE",
    market: "India · ICICI Direct",
    src: `/screenshots/screener.png?v=${ASSET_VERSION}`,
    windowTitle: "Frogger — India Screener · NSE Sector Rotation & Nifty 200",
    caption:
      "Interactive NSE sector rotation matrix with Stage Age, Nifty 50 Follow-Through Day status, and Actionable Long breakouts and pullbacks.",
    icon: Activity,
  },
  {
    id: "notepad",
    filename: "notepad.png",
    label: "Notepad · Trading Journal",
    shortLabel: "Notepad — Rules & Notes",
    market: "Local · US & India",
    src: `/screenshots/notepad.png?v=${ASSET_VERSION}`,
    windowTitle: "Frogger — Notepad · Rules, Lessons & Watchlist Notes",
    caption:
      "Dedicated 3-column journal for Rules, Lessons, and Watchlist notes — isolated per market, auto-saved locally, with rich formatting and Markdown export.",
    icon: NotebookPen,
  },
];

const availableSet = new Set(
  typeof __AVAILABLE_SCREENSHOTS__ !== "undefined"
    ? __AVAILABLE_SCREENSHOTS__
    : ["deep-dive.png", "screener.png"]
);

const SCREENSHOTS = ALL_SCREENSHOTS.filter((item) =>
  availableSet.has(item.filename)
);

const ACTIVE_SCREENSHOTS =
  SCREENSHOTS.length > 0 ? SCREENSHOTS : ALL_SCREENSHOTS.slice(0, 2);

export const AppPreview: React.FC = () => {
  const [activeId, setActiveId] = useState<ScreenshotId>(
    ACTIVE_SCREENSHOTS[0].id
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current =
    ACTIVE_SCREENSHOTS.find((item) => item.id === activeId) ??
    ACTIVE_SCREENSHOTS[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  const thumbGridCols =
    ACTIVE_SCREENSHOTS.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  return (
    <div className="mx-auto mt-9 sm:mt-10 max-w-6xl">
      {/* Interactive screenshot switcher bar */}
      <div className="mb-3.5 flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-200/80 bg-slate-100/80 p-1">
          {ACTIVE_SCREENSHOTS.map((shot) => {
            const Icon = shot.icon;
            const isActive = shot.id === activeId;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveId(shot.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{shot.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* macOS Desktop Window Frame */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-window">
        {/* macOS Window Title Bar */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400/90 border border-rose-500/20" />
            <span className="h-3 w-3 rounded-full bg-amber-400/90 border border-amber-500/20" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/90 border border-emerald-500/20" />
          </div>

          <div className="truncate px-3 text-xs font-medium text-slate-500">
            {current.windowTitle}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {current.market}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand screenshot full size"
              className="inline-flex items-center gap-1 rounded-md border border-slate-200/90 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-500 hover:border-slate-300 hover:text-slate-800 transition-colors"
            >
              <Maximize2 className="h-3 w-3" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>
        </div>

        {/* Real App Screenshot */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="group relative block w-full bg-white text-left focus:outline-none"
          aria-label={`View ${current.shortLabel} full size`}
        >
          <img
            src={current.src}
            alt={current.windowTitle}
            className="block w-full h-auto bg-white"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
            Click to zoom
          </span>
        </button>
      </div>

      {/* Caption */}
      <p className="mt-3 px-1 text-center text-xs sm:text-sm text-slate-500">
        {current.caption}
      </p>

      {/* Screenshot thumbnails */}
      <div className={`mt-5 grid grid-cols-1 ${thumbGridCols} gap-4 text-left`}>
        {ACTIVE_SCREENSHOTS.map((shot) => {
          const isActive = shot.id === activeId;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => setActiveId(shot.id)}
              className={`group overflow-hidden rounded-xl border bg-white p-2.5 text-left transition-all ${
                isActive
                  ? "border-brand-500 ring-2 ring-brand-500/20 shadow-soft"
                  : "border-slate-200/90 hover:border-slate-300 hover:shadow-sm"
              }`}
            >
              <div className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                <img
                  src={shot.src}
                  alt={shot.shortLabel}
                  className="block w-full h-auto transition-transform duration-200 group-hover:scale-[1.01]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                <span className="text-xs font-semibold text-slate-900">
                  {shot.shortLabel}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isActive
                      ? "bg-brand-50 text-brand-600"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {shot.market}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-size Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.windowTitle}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-700/60 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <span className="truncate text-xs sm:text-sm font-semibold text-slate-700">
                {current.windowTitle}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full size view"
                className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={current.src}
              alt={current.windowTitle}
              className="block max-h-[82vh] w-full object-contain bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};
