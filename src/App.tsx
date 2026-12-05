import { useState } from "react";
import {
  Activity,
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Calculator,
  Check,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Copy,
  FileSpreadsheet,
  FolderInput,
  Globe,
  Layers,
  LayoutDashboard,
  LineChart,
  Monitor,
  NotebookPen,
  PackageOpen,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { AppPreview } from "./components/AppPreview";

declare const __APP_VERSION__: string;

const ASSET_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.2.0";
const APP_VERSION = `v${ASSET_VERSION}`;
const RELEASE_BASE_URL = `https://github.com/ravimetric/frogger-web/releases/download/${APP_VERSION}`;
const MAC_DOWNLOAD_URL = `${RELEASE_BASE_URL}/Frogger.zip`;
const WIN_INSTALLER_URL = `${RELEASE_BASE_URL}/Frogger-Setup-x64.exe`;
const WIN_PORTABLE_URL = `${RELEASE_BASE_URL}/Frogger-Windows-x64.zip`;
const ICON_SRC = `/frogger-icon.png?v=${ASSET_VERSION}`;
const USER_GUIDE_URL = `/Frogger_User_Guide.pdf?v=${ASSET_VERSION}`;
const US_SAMPLE_CSVS_URL = `/sample_csvs/frogger-sample-csvs-us.zip?v=${ASSET_VERSION}`;
const INDIA_SAMPLE_CSVS_URL = `/sample_csvs/frogger-sample-csvs-india.zip?v=${ASSET_VERSION}`;
const XATTR_COMMAND = "xattr -cr /Applications/Frogger.app";

type Platform = "mac" | "windows";

function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "mac";
  return /Windows/i.test(navigator.userAgent) ? "windows" : "mac";
}

function AppleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function WindowsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 5.557L10.355 4.5v7.043H3V5.557zm8.248-1.186L21 3v8.543h-9.752V4.371zM3 12.457h7.355v7.043L3 18.443v-5.986zm8.248 0H21V21l-9.752-1.371v-7.172z" />
    </svg>
  );
}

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

const MAC_SETUP_STEPS = [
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

const WINDOWS_SETUP_STEPS = [
  {
    step: "01",
    title: "Download the installer",
    icon: ArrowDownToLine,
    description:
      "Download Frogger-Setup-x64.exe from the button above (or use the portable Frogger-Windows-x64.zip below if you prefer no installer).",
  },
  {
    step: "02",
    title: "Approve SmartScreen once",
    icon: ShieldAlert,
    description:
      "Because Frogger is an independent, unsigned desktop app, Windows Defender SmartScreen will prompt on first run. Click “More info”, then “Run anyway”.",
  },
  {
    step: "03",
    title: "Install and launch",
    icon: Monitor,
    description:
      "Finish the quick setup wizard and launch Frogger from the Start Menu or Desktop shortcut. All data stays 100% local on your PC.",
  },
];

interface CsvSpecFile {
  filename: string;
  badge: string;
  required: boolean;
  note: string;
  columns: string[];
}

interface CsvSpecGroup {
  market: string;
  folderHint: string;
  files: CsvSpecFile[];
}

const CSV_SPEC_GROUPS: CsvSpecGroup[] = [
  {
    market: "US Mode — Fidelity",
    folderHint: "Saves to data/",
    files: [
      {
        filename: "Portfolio_Positions.csv",
        badge: "Required",
        required: true,
        note: "Open holdings, cash/money market funds (SPAXX**), T-bills, and pending activity.",
        columns: [
          "Account name",
          "Symbol",
          "Description",
          "Quantity",
          "Current value",
          "Cost basis total",
          "Average cost basis",
          "Type",
        ],
      },
      {
        filename: "Accounts_History.csv",
        badge: "Required for Audit",
        required: true,
        note: "Export with Orders + Dividends/Interest checked for FIFO Trade Audit and DRIP tracking.",
        columns: [
          "Run Date",
          "Account",
          "Action",
          "Symbol",
          "Type",
          "Price ($)",
          "Quantity",
          "Amount ($)",
        ],
      },
      {
        filename: "portfolio_totals_history.csv",
        badge: "Optional · Auto-created",
        required: false,
        note: "Month-end Net Asset Value history in data/ for the benchmark growth chart (do not upload via Import CSVs).",
        columns: ["Date", "Total"],
      },
    ],
  },
  {
    market: "India Mode — ICICI Direct",
    folderHint: "Saves to data/india/",
    files: [
      {
        filename: "DematHoldings.csv",
        badge: "Required",
        required: true,
        note: "Current Demat holdings (Sovereign Gold Bonds SGB* / IN00* are auto-excluded).",
        columns: [
          "Stock Name",
          "Stock",
          "ISIN",
          "Allocated Quantity",
          "Blocked for Trade",
          "Block For Margin",
          "Current Market Price",
          "Market Value",
        ],
      },
      {
        filename: "orderBook_Equity_*.csv",
        badge: "Required",
        required: true,
        note: "Executed equity buy/sell orders (multiple date-range files are deduplicated by Order Ref.).",
        columns: [
          "Date",
          "Stock",
          "Action",
          "Qty",
          "Price",
          "Trade Value",
          "Order Ref.",
          "Brokerage Incl. Taxes",
        ],
      },
      {
        filename: "orderBook_IPO_*.csv",
        badge: "Optional · IPOs only",
        required: false,
        note: "IPO order book (Executed rows reconcile against DematHoldings.csv).",
        columns: ["COMP NAME", "STATUS DESC", "Amount Payable", "Order Date"],
      },
    ],
  },
];

export default function App() {
  const [copied, setCopied] = useState(false);
  const [showCsvSpec, setShowCsvSpec] = useState(false);
  const [detectedPlatform] = useState<Platform>(detectPlatform);
  const [setupPlatform, setSetupPlatform] = useState<Platform>(detectPlatform);

  const activeSetupSteps =
    setupPlatform === "mac" ? MAC_SETUP_STEPS : WINDOWS_SETUP_STEPS;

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
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src={ICON_SRC}
              alt="Frogger Logo"
              className="h-8 w-8 object-contain drop-shadow-sm transition-transform group-hover:scale-105"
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
              Setup
            </a>
            <a href="#resources" className="hover:text-slate-900 transition-colors">
              Sample CSVs
            </a>
          </nav>

          <a
            href={USER_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200/80 bg-brand-50/70 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-100/70 transition-colors"
          >
            <BookOpen className="h-3.5 w-3.5 text-brand-600" />
            <span>User Guide</span>
            <span className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-brand-600 ring-1 ring-brand-200/70">
              PDF
            </span>
          </a>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section className="hero-glow relative overflow-hidden pt-7 pb-14 sm:pt-9 sm:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8 text-left">
              {/* Left Column: Brand, Value Prop & Primary Downloads */}
              <div className="lg:col-span-7">
                {/* Horizontal Brand Lockup */}
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <img
                    src={ICON_SRC}
                    alt="Frogger Desktop App Icon"
                    className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 object-contain drop-shadow-[0_8px_18px_rgba(15,23,42,0.12)]"
                  />
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-none">
                        Frogger
                      </h1>
                      <span className="text-sm sm:text-base font-semibold tracking-tight text-brand-500">
                        Make the Jump.
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                        {APP_VERSION}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm sm:text-base lg:text-lg font-medium text-slate-600 leading-snug">
                      Stock &amp; ETF Research, Portfolio Dashboard, &amp; Trading Review
                    </p>
                  </div>
                </div>

                {/* Inline Trust & Market Strip */}
                <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-brand-700">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-500" />
                    <span>100% Local — data never leaves your computer</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span>US (Fidelity) &amp; India (ICICI Direct)</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span>Free · No login</span>
                </div>

                {/* Primary & Secondary Download CTAs */}
                <div
                  id="download-link"
                  className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3"
                >
                  {(detectedPlatform === "windows"
                    ? (["windows", "mac"] as const)
                    : (["mac", "windows"] as const)
                  ).map((platform, index) => {
                    const isPrimary = index === 0;
                    const isMac = platform === "mac";
                    return (
                      <a
                        key={platform}
                        href={isMac ? MAC_DOWNLOAD_URL : WIN_INSTALLER_URL}
                        onClick={() => setSetupPlatform(platform)}
                        className={
                          isPrimary
                            ? "inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-cta hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-all"
                            : "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:border-brand-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-all"
                        }
                      >
                        {isMac ? (
                          <AppleIcon className="h-4 w-4 shrink-0" />
                        ) : (
                          <WindowsIcon className="h-4 w-4 shrink-0" />
                        )}
                        <span>
                          {isMac
                            ? "Download for Mac (.zip)"
                            : "Download for Windows (.exe)"}
                        </span>
                      </a>
                    );
                  })}
                </div>

                {/* Compact Tertiary Links */}
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-slate-500">
                  <a
                    href={WIN_PORTABLE_URL}
                    onClick={() => setSetupPlatform("windows")}
                    className="underline decoration-slate-300 underline-offset-4 hover:text-slate-800 hover:decoration-slate-500 transition-colors"
                  >
                    Windows Portable (.zip)
                  </a>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <a
                    href="#resources"
                    className="hover:text-slate-800 transition-colors"
                  >
                    Sample CSVs (.zip) ↓
                  </a>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <a
                    href="#setup"
                    className="hover:text-slate-800 transition-colors"
                  >
                    Full Setup Guide ↓
                  </a>
                </div>
              </div>

              {/* Right Column: Unified Quick-Start Card (User Guide + Compact First-Launch Note) */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-soft divide-y divide-slate-100">
                  {/* Top Half: Featured 4-Page User Guide */}
                  <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-brand-50/70 via-white to-white px-4 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          4-Page User Guide
                        </p>
                        <p className="truncate text-[11px] sm:text-xs text-slate-500">
                          CSV setup, 7 tabs &amp; daily workflow
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={USER_GUIDE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-slate-800 transition-colors"
                      >
                        <span>View PDF</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <a
                        href={USER_GUIDE_URL}
                        download="Frogger_User_Guide.pdf"
                        aria-label="Download User Guide PDF"
                        title="Download PDF"
                        className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-brand-300 hover:text-slate-900 transition-colors"
                      >
                        <ArrowDownToLine className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Bottom Half: Compact First-Launch Safety Note */}
                  <div className="px-4 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>First launch (safe, unsigned app)</span>
                      </span>

                      <div
                        role="tablist"
                        aria-label="Choose operating system for quick install note"
                        className="inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-50 p-0.5"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={setupPlatform === "mac"}
                          onClick={() => setSetupPlatform("mac")}
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all ${
                            setupPlatform === "mac"
                              ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                        >
                          <AppleIcon className="h-3 w-3" />
                          <span>Mac</span>
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={setupPlatform === "windows"}
                          onClick={() => setSetupPlatform("windows")}
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all ${
                            setupPlatform === "windows"
                              ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                        >
                          <WindowsIcon className="h-3 w-3" />
                          <span>Win</span>
                        </button>
                      </div>
                    </div>

                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                      Your OS shows a standard prompt only because Frogger is free and skips paid Apple/Microsoft signing certificates.
                    </p>

                    <div className="mt-2">
                      {setupPlatform === "mac" ? (
                        <>
                          <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
                            <code className="overflow-x-auto whitespace-nowrap font-mono text-[11px] text-slate-800">
                              <span className="select-none text-slate-400 mr-1.5">$</span>
                              {XATTR_COMMAND}
                            </code>
                            <button
                              type="button"
                              onClick={handleCopyCommand}
                              aria-label="Copy Terminal command"
                              className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-all ${
                                copied
                                  ? "bg-emerald-600 text-white"
                                  : "bg-brand-500 text-white hover:bg-brand-600"
                              }`}
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3 w-3" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p className="mt-1.5 text-[11px] text-slate-400">
                            Unzip → drag to Applications → run once in Terminal.
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-700">
                            <span className="font-medium text-slate-600">
                              SmartScreen →
                            </span>
                            <span className="rounded bg-white px-2 py-0.5 font-medium text-slate-800 ring-1 ring-slate-200/80">
                              More info
                            </span>
                            <span aria-hidden="true" className="text-slate-400">
                              →
                            </span>
                            <span className="rounded bg-brand-50 px-2 py-0.5 font-semibold text-brand-700 ring-1 ring-brand-200">
                              Run anyway
                            </span>
                          </div>
                          <p className="mt-1.5 text-[11px] text-slate-400">
                            Normal for unsigned Windows apps — or use Portable .zip.
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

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
                frameworks computed automatically on your computer.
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

        {/* 4. Quick Setup Guide Section */}
        <section
          id="setup"
          className="subtle-grid border-t border-slate-200/75 bg-slate-50/80 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Quick Setup Guide
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Up and running in under a minute
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Three quick steps to install Frogger locally on macOS or Windows.
              </p>

              {/* OS Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Choose operating system"
                className="mt-7 inline-flex items-center rounded-xl border border-slate-200/90 bg-white p-1 shadow-sm"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={setupPlatform === "mac"}
                  onClick={() => setSetupPlatform("mac")}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    setupPlatform === "mac"
                      ? "bg-brand-500 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <AppleIcon className="h-4 w-4" />
                  <span>macOS (.zip)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={setupPlatform === "windows"}
                  onClick={() => setSetupPlatform("windows")}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    setupPlatform === "windows"
                      ? "bg-brand-500 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <WindowsIcon className="h-4 w-4" />
                  <span>Windows (.exe / .zip)</span>
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {activeSetupSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${setupPlatform}-${item.step}`}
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

            {setupPlatform === "mac" ? (
              /* One-Click Copy Terminal Bar */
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
            ) : (
              /* Windows SmartScreen & Portable ZIP Card */
              <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <ShieldAlert className="h-4 w-4 text-brand-500" />
                    <span>Step 2 — First-launch Windows SmartScreen prompt</span>
                  </div>
                  <span className="text-xs text-slate-400">
                    Normal for independent, unsigned Windows apps
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm text-slate-700">
                  <span className="rounded-md bg-white px-2.5 py-1 font-medium text-slate-800 ring-1 ring-slate-200/80">
                    Windows protected your PC
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    →
                  </span>
                  <span className="rounded-md bg-white px-2.5 py-1 font-medium text-slate-800 ring-1 ring-slate-200/80">
                    Click &ldquo;More info&rdquo;
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    →
                  </span>
                  <span className="rounded-md bg-brand-50 px-2.5 py-1 font-semibold text-brand-700 ring-1 ring-brand-200">
                    Click &ldquo;Run anyway&rdquo;
                  </span>
                </div>

                <div className="mt-3.5 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Prefer no installer or on a restricted PC? Unzip the portable archive anywhere and run{" "}
                    <code className="font-mono text-slate-700">Frogger.exe</code> directly.
                  </span>
                  <a
                    href={WIN_PORTABLE_URL}
                    className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700 transition-colors"
                  >
                    <ArrowDownToLine className="h-3.5 w-3.5" />
                    <span>Download Portable (.zip)</span>
                  </a>
                </div>
              </div>
            )}

            {/* User Guide & Sample CSVs */}
            <div
              id="resources"
              className="mt-12 scroll-mt-24 border-t border-slate-200/80 pt-10"
            >
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  Getting Started Resources
                </p>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  User Guide &amp; Sample CSVs
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  Learn the 5-step workflow or test Frogger with fictional brokerage files before importing your own.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Card 1: User Guide PDF */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                        4-Page PDF
                      </span>
                    </div>

                    <h4 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
                      Visual Quick-Start &amp; User Guide
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Step-by-step walkthrough covering how to export Fidelity &amp; ICICI Direct CSVs, all 7 sidebar tabs, daily signals, and keyboard shortcuts.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100">
                    <a
                      href={USER_GUIDE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-brand-600 transition-colors"
                    >
                      <span>View Guide (PDF)</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={USER_GUIDE_URL}
                      download="Frogger_User_Guide.pdf"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-brand-300 hover:bg-slate-50 transition-colors"
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Card 2: Sample CSV Templates */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                        <FileSpreadsheet className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                        Dummy Data
                      </span>
                    </div>

                    <h4 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
                      Test-Drive with Sample CSVs
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Try Frogger safely with fictional positions and trades first, or use these minimal CSV templates to format exports from another broker.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100">
                    <a
                      href={US_SAMPLE_CSVS_URL}
                      download="frogger-sample-csvs-us.zip"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-brand-600 transition-colors"
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" />
                      <span>US — Fidelity (.zip)</span>
                    </a>
                    <a
                      href={INDIA_SAMPLE_CSVS_URL}
                      download="frogger-sample-csvs-india.zip"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-brand-300 hover:bg-slate-50 transition-colors"
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" />
                      <span>India — ICICI Direct (.zip)</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Collapsible Required CSV Columns Reference */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
                <button
                  type="button"
                  aria-expanded={showCsvSpec}
                  onClick={() => setShowCsvSpec((prev) => !prev)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50/80 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FileSpreadsheet className="h-4 w-4 shrink-0 text-brand-500" />
                    <span>Using another broker? View required CSV columns</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      showCsvSpec ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showCsvSpec && (
                  <div className="border-t border-slate-200/80 bg-slate-50/50 p-5 sm:p-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {CSV_SPEC_GROUPS.map((group) => (
                        <div key={group.market} className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <h5 className="text-sm font-bold text-slate-900">
                              {group.market}
                            </h5>
                            <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-500 ring-1 ring-slate-200/80">
                              {group.folderHint}
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            {group.files.map((file) => (
                              <div
                                key={file.filename}
                                className="rounded-xl border border-slate-200/90 bg-white p-3.5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <code className="font-mono text-xs font-semibold text-slate-900">
                                    {file.filename}
                                  </code>
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                      file.required
                                        ? "bg-brand-50 text-brand-700"
                                        : "bg-slate-100 text-slate-600"
                                    }`}
                                  >
                                    {file.badge}
                                  </span>
                                </div>
                                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                  {file.note}
                                </p>
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {file.columns.map((col) => (
                                    <code
                                      key={col}
                                      className="rounded bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-700 ring-1 ring-slate-200/80"
                                    >
                                      {col}
                                    </code>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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
