import React, { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  GraduationCap,
  LayoutGrid,
  Maximize2,
  PieChart,
  X,
} from "lucide-react";

declare const __PIGGY_VERSION__: string;

const PIGGY_VERSION =
  typeof __PIGGY_VERSION__ !== "undefined" ? __PIGGY_VERSION__ : "2.0.0";

type PiggyShotId = "overview" | "india" | "portfolio" | "kids";

interface PiggyShotItem {
  id: PiggyShotId;
  label: string;
  shortLabel: string;
  badge: string;
  src: string;
  windowTitle: string;
  caption: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PIGGY_SCREENSHOTS: PiggyShotItem[] = [
  {
    id: "overview",
    label: "Overview · Net Worth & Cash Flow",
    shortLabel: "Executive Overview",
    badge: "USD & INR",
    src: `/screenshots/piggy-overview.png?v=${PIGGY_VERSION}`,
    windowTitle: "Piggy — Executive Overview · Net Worth, Monthly Burn & Allocation",
    caption:
      "Consolidated India & USA net worth, regular vs. one-time cash flow, and allocation health",
    icon: LayoutGrid,
  },
  {
    id: "india",
    label: "India Budget & Expenses (₹)",
    shortLabel: "India Budget & Expenses",
    badge: "Strictly INR (₹)",
    src: `/screenshots/piggy-india.png?v=${PIGGY_VERSION}`,
    windowTitle: "Piggy — India Budget & Expenses · Multi-Year Analytics",
    caption:
      "Regular vs. One-time spending donuts, YoY category averages, monthly matrix, and UPI batch entry",
    icon: ArrowLeftRight,
  },
  {
    id: "portfolio",
    label: "Portfolio & Assets · Rebalancing",
    shortLabel: "Portfolio & Assets",
    badge: "Snapshots · Frozen FX",
    src: `/screenshots/piggy-portfolio.png?v=${PIGGY_VERSION}`,
    windowTitle: "Piggy — Portfolio & Assets · Country Matrix & Dated Snapshots",
    caption:
      "India & USA asset ledger, target allocation deltas, bulk inline edits, and dated net worth snapshots",
    icon: PieChart,
  },
  {
    id: "kids",
    label: "Kids' Accounts · Fidelity & MF",
    shortLabel: "Kids' Accounts",
    badge: "INR · USD · EUR",
    src: `/screenshots/piggy-kids.png?v=${PIGGY_VERSION}`,
    windowTitle: "Piggy — Kids' Accounts · Auto-Growing Ownership Shares",
    caption:
      "Earmarked child shares in shared pools with live FX fee previews and immutable audit history",
    icon: GraduationCap,
  },
];

export const PiggyPreview: React.FC = () => {
  const [lightboxId, setLightboxId] = useState<PiggyShotId | null>(null);

  const lightboxShot = lightboxId
    ? PIGGY_SCREENSHOTS.find((item) => item.id === lightboxId) ?? null
    : null;

  useEffect(() => {
    if (!lightboxShot) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxId(null);
      } else if (
        (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
        PIGGY_SCREENSHOTS.length > 1
      ) {
        event.preventDefault();
        const currentIndex = PIGGY_SCREENSHOTS.findIndex(
          (item) => item.id === lightboxShot.id
        );
        if (currentIndex === -1) return;
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex =
          (currentIndex + delta + PIGGY_SCREENSHOTS.length) %
          PIGGY_SCREENSHOTS.length;
        setLightboxId(PIGGY_SCREENSHOTS[nextIndex].id);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxShot]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {PIGGY_SCREENSHOTS.map((shot) => {
          const Icon = shot.icon;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => setLightboxId(shot.id)}
              aria-label={`View ${shot.shortLabel} full size`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-window focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  <span>{shot.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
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
              <div className="inline-flex flex-wrap items-center rounded-lg border border-slate-200/90 bg-white p-0.5">
                {PIGGY_SCREENSHOTS.map((shot) => {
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
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{shot.shortLabel}</span>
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
                {lightboxShot.badge}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
