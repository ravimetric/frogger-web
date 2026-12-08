import React, { useEffect, useState } from "react";
import { Activity, LineChart, Maximize2, X } from "lucide-react";

declare const __AVAILABLE_SCREENSHOTS__: string[];
declare const __APP_VERSION__: string;

const ASSET_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.4.0";

type ScreenshotId = "deep-dive" | "screener";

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
    label: "Deep Dive · US",
    shortLabel: "Deep Dive — US Market",
    market: "US · Fidelity",
    src: `/screenshots/deep-dive.png?v=${ASSET_VERSION}`,
    windowTitle: "Frogger — Deep Dive · Eli Lilly (LLY) · US Market",
    caption: "Eli Lilly (LLY) — 2-box setup audit, trend signals & 10-yr valuation",
    icon: LineChart,
  },
  {
    id: "screener",
    filename: "screener.png",
    label: "Screener · India",
    shortLabel: "Screener — India NSE",
    market: "India · ICICI Direct",
    src: `/screenshots/screener.png?v=${ASSET_VERSION}`,
    windowTitle: "Frogger — India Screener · NSE Sector Rotation & Nifty 200",
    caption: "Nifty 200 — NSE sector rotation, 7-rule Early Longs & live filters",
    icon: Activity,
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
  SCREENSHOTS.length > 0 ? SCREENSHOTS : ALL_SCREENSHOTS;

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

  return (
    <div className="w-full">
      {/* Top Switcher & Expand Bar */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-xl border border-slate-200/80 bg-slate-100/80 p-1">
          {ACTIVE_SCREENSHOTS.map((shot) => {
            const Icon = shot.icon;
            const isActive = shot.id === activeId;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveId(shot.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-brand-500 text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{shot.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Expand screenshot full size"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm hover:border-slate-300 hover:text-slate-900 transition-colors"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span>Expand</span>
        </button>
      </div>

      {/* Floating App Screenshot Frame */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-window">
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

      {/* Concise Footer Strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
        <span>{current.caption}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {current.market}
        </span>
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
