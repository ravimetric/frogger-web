import React, { useEffect, useState } from "react";
import { Activity, ArrowUpRight, LineChart, Maximize2, X } from "lucide-react";

declare const __AVAILABLE_SCREENSHOTS__: string[];
declare const __APP_VERSION__: string;

const ASSET_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "2.1.0";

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
    label: "Deep Dive · US (LLY)",
    shortLabel: "Deep Dive — US Market",
    market: "US · USD ($)",
    src: `/screenshots/deep-dive.png?v=${ASSET_VERSION}`,
    windowTitle: "Frogger — Deep Dive · Eli Lilly (LLY) · US Market",
    caption: "Eli Lilly (LLY) — 2-box audit, 5Y Quality Gate, Swing Structure & 5.0% stop",
    icon: LineChart,
  },
  {
    id: "screener",
    filename: "screener.png",
    label: "Screener · India Nifty",
    shortLabel: "Screener — India NSE",
    market: "India · NSE (₹)",
    src: `/screenshots/screener.png?v=${ASSET_VERSION}`,
    windowTitle: "Frogger — India Screener · NSE Sector Rotation & Nifty 200",
    caption: "Nifty 200 — NSE sector rotation, Strategic/Tactical setups, Structure & Coil",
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
  const [lightboxId, setLightboxId] = useState<ScreenshotId | null>(null);

  const lightboxShot = lightboxId
    ? ACTIVE_SCREENSHOTS.find((item) => item.id === lightboxId) ?? null
    : null;

  useEffect(() => {
    if (!lightboxShot) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxId(null);
      } else if (
        (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
        ACTIVE_SCREENSHOTS.length > 1
      ) {
        event.preventDefault();
        const currentIndex = ACTIVE_SCREENSHOTS.findIndex(
          (item) => item.id === lightboxShot.id
        );
        if (currentIndex === -1) return;
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex =
          (currentIndex + delta + ACTIVE_SCREENSHOTS.length) %
          ACTIVE_SCREENSHOTS.length;
        setLightboxId(ACTIVE_SCREENSHOTS[nextIndex].id);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxShot]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {ACTIVE_SCREENSHOTS.map((shot) => {
          const Icon = shot.icon;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => setLightboxId(shot.id)}
              aria-label={`View ${shot.shortLabel} full size`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300/80 hover:shadow-window focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-brand-500" />
                  <span>{shot.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600" />
              </div>

              <div className="relative aspect-[3/2] w-full overflow-hidden bg-white">
                <img
                  src={shot.src}
                  alt={shot.windowTitle}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  Click to zoom
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-size Lightbox Modal */}
      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.windowTitle}
          onClick={() => setLightboxId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-700/60 bg-white shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <div className="inline-flex items-center rounded-lg border border-slate-200/90 bg-white p-0.5">
                {ACTIVE_SCREENSHOTS.map((shot) => {
                  const Icon = shot.icon;
                  const isActive = shot.id === lightboxShot.id;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => setLightboxId(shot.id)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-brand-500 text-white shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{shot.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close full size view"
                className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <img
              src={lightboxShot.src}
              alt={lightboxShot.windowTitle}
              className="block max-h-[80vh] w-full object-contain bg-white"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-600">
              <span>{lightboxShot.caption}</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {lightboxShot.market}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
