import { useState } from "react";
import {
  Activity,
  ArrowDownToLine,
  ArrowUpRight,
  Bookmark,
  Calculator,
  Check,
  ClipboardCheck,
  Compass,
  Copy,
  FolderInput,
  Globe,
  Layers,
  LayoutDashboard,
  LineChart,
  NotebookPen,
  PackageOpen,
  Settings,
  ShieldCheck,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { AppPreview } from "./components/AppPreview";

declare const __APP_VERSION__: string;

const ASSET_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.2.0";
const APP_VERSION = `v${ASSET_VERSION}`;
const DOWNLOAD_URL = `https://github.com/ravimetric/frogger-web/releases/download/${APP_VERSION}/Frogger.zip`;
const ICON_SRC = `/frogger-icon.png?v=${ASSET_VERSION}`;
const XATTR_COMMAND = "xattr -cr /Applications/Frogger.app";

const APP_VIEWS = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    badge: "Portfolio & Risk",
    description:
      "Track portfolio growth, True NAV, open stop risk, and an Action Queue for positions needing attention — with Stage (Age), Mansfield RS, Profit-Lock stop ratchets, and benchmark comparisons in USD (Fidelity) or ₹ vs. Nifty 50 (ICICI Direct).",
    highlights: ["True NAV & Action Queue", "Profit-Lock Stop Ratchets", "US & India Portfolios"],
  },
  {
    name: "Screener",
    icon: Activity,
    badge: "Discovery",
    description:
      "Scan interactive sector rotation matrices (with Stage Age and click-to-filter) and surface decision-ready Breakouts, Pullbacks & Tight Bases, and US Short Breakdowns across US equities, ETFs, and India NSE Nifty 200.",
    highlights: ["Actionable Long & Short Buckets", "Click-to-Filter Sectors", "NSE Nifty 200 Long-Only"],
  },
  {
    name: "Watchlist",
    icon: Bookmark,
    badge: "Monitoring & Radar",
    description:
      "Pair custom watchlists with a strictly technical Market Radar (5-day risers/fallers and unusual volume), 5D movers strip, 1-click technical presets, and unified buy/hold/avoid/short verdicts.",
    highlights: ["Technical Market Radar", "1-Click Setup Presets", "5-Day Movers & Volume"],
  },
  {
    name: "Deep Dive",
    icon: LineChart,
    badge: "Single Ticker",
    description:
      "Full technical workstation for any US or NSE symbol: composite action verdict, 1-row signal checklist, $ / ₹ risk sizing, and multi-tab charts for Setup & Timing (Stage / Darvas / GMMA) and 10-Year Macro & Valuation Z-Score.",
    highlights: ["Composite Action Verdict", "Setup & 10Y Valuation Tabs", "Darvas Box & ATR Sizing"],
  },
  {
    name: "Trade Audit",
    icon: ClipboardCheck,
    badge: "Calendar-Month Audit",
    description:
      "Import local Fidelity or ICICI Direct CSVs for calendar-month FIFO audits, a 4-card Tactical campaign KPI strip (win rate, payoff ratio, expectancy, profit factor), and a split-adjusted Post-Exit Timing Matrix.",
    highlights: ["Calendar-Month FIFO Audit", "Campaign KPI & Expectancy", "Post-Exit Timing Matrix"],
  },
  {
    name: "Notepad",
    icon: NotebookPen,
    badge: "Trading Journal",
    description:
      "Dedicated 3-column journal for Rules, Lessons, and Watchlist notes — isolated per market (US & India), auto-saved locally with rich formatting, timestamps, and one-click Markdown export.",
    highlights: ["Rules, Lessons & Watchlist", "Isolated US & India Notes", "Auto-Save & .md Export"],
  },
  {
    name: "Settings",
    icon: Settings,
    badge: "Configuration",
    description:
      "Configure risk-per-trade and max loss caps, target allocations, Screener and Audit thresholds, start dates, inline cash-flow logs, and instant US (Long & Short) / India (Long-Only) switching.",
    highlights: ["US / India Market Toggle", "Risk & Max-Loss Controls", "Screener & Audit Rules"],
  },
];

const BUILT_IN_RULES = [
  {
    title: "Unified Stage & Composite Action Engine",
    tag: "30W/10W SMA & Mansfield RS",
    icon: TrendingUp,
    summary:
      "Classifies every stock and ETF with 30W & 10W SMA slopes, Weinstein stage age, Mansfield RS zero-crosses, and 10-year log-regression Z-Score into consistent buy/hold/avoid/short verdicts across every view.",
    metrics: ["30W & 10W Stage Age", "Mansfield RS & Crosses", "10-Yr Log Z-Score"],
  },
  {
    title: "William O'Neil 25-Day Macro Regime",
    tag: "Distribution & FTD",
    icon: ShieldCheck,
    summary:
      "Tracks rolling 25-session Distribution Days and Follow-Through Day (FTD) reversals on SPY and Nifty 50 (with volume-reliability safeguards) to adapt market posture and sizing before drawdowns compound.",
    metrics: ["25-Day Distribution Count", "Follow-Through Day Logic", "SPY & Nifty 50 Regimes"],
  },
  {
    title: "Interactive Sector Rotation",
    tag: "Leadership & Stage Age",
    icon: Compass,
    summary:
      "Ranks US GICS sectors and NSE sectoral indices by relative strength, trend slope, and Stage (Age) with click-to-filter tables so capital stays aligned with institutional leadership.",
    metrics: ["US GICS & NSE Sectors", "Stage (Age) Tracking", "Click-to-Filter Matrix"],
  },
  {
    title: "GMMA, Darvas Box & Profit-Lock Stops",
    tag: "Entries & Risk Ratchets",
    icon: Layers,
    summary:
      "Pairs daily Guppy EMA ribbons and conditional Darvas Boxes with standardized 14D ATR% sizing, max-loss-capped initial stops, and peak/trough Profit-Lock trailing ratchets.",
    metrics: ["Daily GMMA Ribbons", "Conditional Darvas Boxes", "Peak Profit-Lock Stops"],
  },
  {
    title: "Calendar-Month FIFO, TWR & Campaign Audit",
    tag: "Institutional Accounting",
    icon: Calculator,
    summary:
      "Computes strict lot-level FIFO P&L and cash-flow-adjusted TWR from local Fidelity or ICICI Direct CSVs, paired with calendar-month campaign expectancy and split-adjusted post-exit timing.",
    metrics: ["Lot-Level FIFO & TWR", "Campaign Payoff & Expectancy", "Post-Exit Timing Matrix"],
  },
];

const SETUP_STEPS = [
  {
    step: "01",
    title: "Unzip the download",
    icon: PackageOpen,
    description:
      "Download Frogger.zip from the button above and double-click it in Finder to extract Frogger.app.",
  },
  {
    step: "02",
    title: "Drag to Applications",
    icon: FolderInput,
    description:
      "Move Frogger.app into your macOS Applications folder so it sits alongside your other desktop apps.",
  },
  {
    step: "03",
    title: "Run Terminal command once",
    icon: Terminal,
    description:
      "Because Frogger is an independent, locally built macOS app, clear the download quarantine attribute once in Terminal before your first launch.",
  },
];

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(XATTR_COMMAND);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = XATTR_COMMAND;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src={ICON_SRC}
              alt="Frogger Logo"
              className="h-9 w-9 object-contain drop-shadow-sm transition-transform group-hover:scale-105"
            />
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold tracking-tight text-slate-900">
                Frogger
              </span>
              <span className="hidden sm:inline-block rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                frogger.in
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a href="#views" className="hover:text-slate-900 transition-colors">
              7 Views
            </a>
            <a href="#rules" className="hover:text-slate-900 transition-colors">
              Built-In Rules
            </a>
            <a href="#setup" className="hover:text-slate-900 transition-colors">
              Mac Setup
            </a>
          </nav>

          <a
            href={DOWNLOAD_URL}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-brand-600 transition-colors"
          >
            <ArrowDownToLine className="h-4 w-4" />
            <span>Download</span>
          </a>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section className="hero-glow relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
            {/* Local Privacy Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50/70 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-brand-700 shadow-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand-500" />
              <span>
                100% Local on macOS — Your brokerage data never leaves your Mac
              </span>
            </div>

            {/* Hero Logo & App Name */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3">
              <img
                src={ICON_SRC}
                alt="Frogger macOS App Icon"
                className="h-24 w-24 sm:h-28 sm:w-28 object-contain drop-shadow-[0_12px_24px_rgba(15,23,42,0.14)]"
              />
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
                Frogger
              </h1>
              <p className="text-base sm:text-lg font-semibold tracking-tight text-brand-500">
                Make the Jump.
              </p>
            </div>

            {/* Subtitle */}
            <p className="mx-auto mt-3 max-w-2xl text-lg sm:text-xl font-medium text-slate-600 leading-relaxed">
              Stock &amp; ETF Research, Portfolio Dashboard, &amp; Trading Review
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              id="download-link"
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
            >
              <a
                href={DOWNLOAD_URL}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-cta hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-all"
              >
                <ArrowDownToLine className="h-5 w-5" />
                <span>Download for Mac (.zip)</span>
              </a>

              <a
                href="#setup"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors"
              >
                <span>Quick Mac Setup</span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-400">
              {APP_VERSION} · Native macOS Desktop App · US (Fidelity) &amp; India (ICICI Direct) ·
              No cloud login or subscription
            </p>

            {/* Interactive Screenshot Preview Area */}
            <AppPreview />
          </div>
        </section>

        {/* 2. The 7 Views Section */}
        <section
          id="views"
          className="border-t border-slate-200/75 bg-slate-50/60 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  Workspace Architecture
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Seven focused views from macro scan to post-trade audit
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Everything you need for disciplined weekly research, personal
                  notes, and daily execution — built with dual-market support
                  out of the box.
                </p>
              </div>

              {/* Dual-market pill strip */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <Globe className="h-3.5 w-3.5 text-brand-500" />
                  US · Fidelity ($) · Long &amp; Short
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <Globe className="h-3.5 w-3.5 text-brand-500" />
                  India · ICICI Direct (₹) · Long-Only
                </span>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
              {APP_VIEWS.map((view, index) => {
                const Icon = view.icon;
                // 3 cards across top row, then 2 + 2 across lower rows for clean symmetry
                const colSpan =
                  index < 3 ? "lg:col-span-4" : "lg:col-span-6";
                return (
                  <article
                    key={view.name}
                    className={`${colSpan} group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300/80 hover:shadow-soft`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                          {view.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                        {view.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {view.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                      {view.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-inset ring-slate-200/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Built-In Rules Section */}
        <section id="rules" className="border-t border-slate-200/75 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Systematic Playbook
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Built-in rules, zero spreadsheet glue
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Proven trend-following, macro risk, and portfolio accounting
                frameworks computed automatically on your Mac.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
              {BUILT_IN_RULES.map((rule, index) => {
                const Icon = rule.icon;
                // First 3 cards span 2 cols each (3 across); bottom 2 cards span 3 cols each (2 across) for crisp symmetry
                const colSpan =
                  index < 3 ? "lg:col-span-2" : "lg:col-span-3";

                return (
                  <div
                    key={rule.title}
                    className={`${colSpan} flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 transition-colors hover:border-brand-300/80 hover:bg-white hover:shadow-soft`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm ring-1 ring-slate-200/80">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-brand-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-700">
                          {rule.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
                        {rule.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {rule.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-200/70">
                      {rule.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Quick Mac Setup Guide Section */}
        <section
          id="setup"
          className="subtle-grid border-t border-slate-200/75 bg-slate-50/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Quick Mac Setup Guide
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Up and running in under a minute
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Three quick steps to install Frogger locally on macOS.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SETUP_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 font-mono text-xs font-bold text-brand-600">
                        {item.step}
                      </span>
                      <Icon className="h-5 w-5 text-slate-400" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* One-Click Copy Terminal Bar */}
            <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-soft">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Terminal className="h-4 w-4 text-brand-500" />
                  <span>Step 3 — Run once in macOS Terminal</span>
                </div>
                <span className="text-xs text-slate-400">
                  Removes the unsigned-app quarantine flag for local launch
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <code className="overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-sm text-slate-800">
                  <span className="select-none text-slate-400 mr-2">$</span>
                  {XATTR_COMMAND}
                </code>

                <button
                  type="button"
                  onClick={handleCopyCommand}
                  aria-label="Copy Terminal command"
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                    copied
                      ? "bg-emerald-600 text-white"
                      : "bg-brand-500 text-white hover:bg-brand-600"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <img
              src={ICON_SRC}
              alt="Frogger"
              className="h-7 w-7 object-contain"
            />
            <span className="text-sm font-semibold text-slate-900">
              Frogger
            </span>
            <span className="text-sm text-slate-400">
              © {new Date().getFullYear()} Frogger (frogger.in)
            </span>
          </div>

          <p className="text-xs text-slate-500 max-w-md sm:text-right">
            Frogger is a personal stock research and portfolio review tool — not
            financial, tax, or investment advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
