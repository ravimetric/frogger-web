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
  X,
} from "lucide-react";
import { AppPreview } from "./components/AppPreview";

declare const __APP_VERSION__: string;

const ASSET_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "2.1.0";
const APP_VERSION = `v${ASSET_VERSION}`;
const RELEASE_BASE_URL = `https://github.com/ravimetric/frogger-web/releases/download/${APP_VERSION}`;
const MAC_DOWNLOAD_URL = `${RELEASE_BASE_URL}/Frogger.zip`;
const WIN_INSTALLER_URL = `${RELEASE_BASE_URL}/Frogger-Setup-x64.exe`;
const WIN_PORTABLE_URL = `${RELEASE_BASE_URL}/Frogger-Windows-x64.zip`;
const ICON_SRC = `/frogger-icon.png?v=${ASSET_VERSION}`;
const PIGGY_ICON_SRC = `/piggy-icon.png?v=${ASSET_VERSION}`;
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
      "Track True NAV, Day/Unrealized/Realized P&L, Cash & T-Bill Yield (US), Total Open Risk (incl. Core & Strategic 30W − 2% exits), and cash-flow-adjusted benchmark growth ($ / ₹, TWR & India XIRR) — with a 30W Market Regime banner, 5-bucket US allocation, US & India Category tags, Action Queue (with co-visible ADD & Earnings Near), and expandable price/stop drawers.",
    highlights: ["True NAV, TWR & XIRR", "Total Open Risk & Signals", "US & India Strategic Parity"],
  },
  {
    name: "Screener",
    icon: Activity,
    badge: "Discovery",
    description:
      "Scan US GICS (11 ETFs), Cross-Asset/Breadth/Factor (15 ETFs), and India NSE (9 indices) rotation matrices, then rank Strategic Long (5Y Quality Gate), Tactical Long, and strictly-Tactical US Short setups across $5B+ US equities and Nifty 200 by Best Entry Quality — with Structure (HH/HL) & Coil (VDU) filters, Leading/Lagging toggles, Defensives Only, Hide Rubber-Bands, and Penalty Box filters.",
    highlights: ["5Y Quality Gate Routing", "Structure & Coil Filters", "Strategic & Tactical Tables"],
  },
  {
    name: "Watchlist",
    icon: Bookmark,
    badge: "Monitoring & Radar",
    description:
      "Combine auto-synced live holdings tabs (Current Core/Long/Short in US, Current Long in India, plus Past Holdings) and editable watchlists in one cached view — paired with a 4-tab Market Radar (5D movers & volume spikes), Strategic/Tactical setup pills, Structure & Coil filters, 30-day Penalty Box badges (US & India), and 10Y Valuation Z-Score filters.",
    highlights: ["Auto-Synced Live Holdings", "4-Tab Market Radar", "Structure, Coil & Penalty Box"],
  },
  {
    name: "Deep Dive",
    icon: LineChart,
    badge: "Single Ticker",
    description:
      "Complete pre-trade audit for any US or NSE ticker: 2 summary boxes (Swing Structure, Tightness/Coil, fixed 5.0% Initial Stop, Profit Margin & 5Y Quality Gate), Guardrail banners (Earnings, Penalty Box, <30d IPO, Bear Non-Def Long, Weekend Short Risk), and 6 Plotly charts — with 50D Avg Vol plus toggleable Swings, AVWAP & Vol Profile (POC) on Daily Price & Volume.",
    highlights: ["5Y Quality Gate & 5% Stop", "Swings, AVWAP & Vol Profile", "Guardrails & 6 Plotly Charts"],
  },
  {
    name: "Trade Audit",
    icon: ClipboardCheck,
    badge: "Cohort & FIFO Audit",
    description:
      "Reconcile local US (incl. DRIP & dividends) or India (Equity & IPO) broker CSVs with full US & India Strategic + Tactical parity: Cohort vs. Realized FIFO scorecards, Tactical Stop Leaks (<−7%) separated from Strategic 30W ± 2% exceptions, strictly-Tactical US short audits, 2-Strike 30-Day Penalty Box, Rule Flags, pyramiding, and Post-Exit Timing.",
    highlights: ["US & India Strategic Parity", "Stop Leaks & 30W ± 2% Audit", "30d Penalty Box & Timing"],
  },
  {
    name: "Notepad",
    icon: NotebookPen,
    badge: "Trading Journal",
    description:
      "Dedicated 3-column journal for Rules, Lessons, and Watchlist notes — isolated per market (US & India), auto-saved locally with Bold, bullet/numbered lists, one-click date stamps, and Copy / Markdown (.md) export.",
    highlights: ["Rules, Lessons & Watchlist", "Isolated US & India Notes", "Auto-Save & .md Export"],
  },
  {
    name: "Settings",
    icon: Settings,
    badge: "Configuration",
    description:
      "Configure CSV folders (15s auto-watch), single-source-of-truth Tactical stops (5% / +5% / 10%) and +5% adds (50% opening shares) shared by Dashboard & Audit, $10k Core weekly DCA, Core & Strategic 30W Buffers (2%), US & India Strategic lists, Stage & Screener params, watchlists, Cash-Flow logs (US), and IPO maps (India) — zero artificial position caps.",
    highlights: ["Single-Source 5%/5%/10% Rules", "US & India Strategic Lists", "Zero Caps · Core DCA & Maps"],
  },
];

const BUILT_IN_RULES = [
  {
    title: "Strategic & Tactical Setup Engine",
    tag: "5Y Quality Gate & Structure",
    icon: TrendingUp,
    summary:
      "Routes every stock and ETF into Strategic Long (Stage 2 ≤12w + trailing 5Y Quality Gate beating SPY/Nifty 50 with ≥4/5 green years, worst ≥−25%, ATR ≤4%, Rev/PM & 10Y Z checks), Tactical Long (fresh GMMA ≤6w or Stage 2 fallback), or strictly-Tactical US Shorts — ranked by Entry Quality with Swing Structure (HH/HL) & Coil (VDU) timing.",
    metrics: ["5Y Strategic Quality Gate", "Swing Structure & Coil/VDU", "AVWAP & Vol Profile (POC)"],
  },
  {
    title: "3-Regime Market Classifier (30W Macro)",
    tag: "Bull / Transition / Bear",
    icon: ShieldCheck,
    summary:
      "Classifies macro posture into Bull (Stage 2), Transition (Stage 1/3), or Bear (Stage 4) via SPY & QQQ 30W SMA & 4W slopes (and Nifty 50 30W in India) with allocation targets, enforcing Defensives-Only screening in Transition/Bear regimes across both US & India alongside 25-day distribution stats.",
    metrics: ["SPY, QQQ & Nifty 50 30W", "Bull / Transition / Bear Targets", "US & India Defensives Guardrail"],
  },
  {
    title: "Sector, Cross-Asset & Factor Rotation",
    tag: "Sectors, Macro & Factors",
    icon: Compass,
    summary:
      "Ranks SPY + 11 US GICS sectors, 15 Cross-Asset/Breadth/Factor ETFs (Gold, Copper, Oil, Bonds, DXY, Int'l, IWM/RSP, Momentum/Value/Quality/Low-Vol), and Nifty 50 + 9 NSE indices as Leader or Lagging by 10W slope, Stage (Age), and Mansfield RS.",
    metrics: ["US GICS & NSE Sectors", "15 Cross-Asset & Factor ETFs", "Click-to-Filter Matrix"],
  },
  {
    title: "Unified Buckets, Stops, Adds & Open Risk",
    tag: "Price-Based 5% / +5% / 10%",
    icon: Layers,
    summary:
      "Tactical (US & India Long + all US Shorts): 5% initial stop off first buy → at +5%, lock at first buy & trail 10% (ProfitLock) + strict 30W exit. Strategic (US & India) & Core ETFs (US): 30W − 2% buffer exit included in Total Open Risk, +5% last-buy pyramiding (50% opening shares), $10k/wk Core DCA, zero single-ticker caps, and Earnings / Weekend Short guardrails.",
    metrics: ["5% First-Buy → 10% ProfitLock", "30W − 2% Core & Strategic Risk", "Zero Caps · +5% Pyramiding"],
  },
  {
    title: "Cohort & FIFO Audit, Penalty Box & TWR",
    tag: "Institutional Accounting",
    icon: Calculator,
    summary:
      "Computes dividend-adjusted FIFO P&L with US & India Strategic + Tactical parity, entry-month Cohort (Realized + Open MTM) scorecards, cash-flow-adjusted TWR & India XIRR benchmarks, 2-Strike 30-Day Penalty Box cooldowns, Tactical Stop Leaks (<−7%) separated from Strategic 30W ± 2% compliance, Quick-Stop Counterfactuals, and split-adjusted Post-Exit Timing.",
    metrics: ["US & India Strategic Parity", "Stop Leaks & 30W ± 2% Checks", "30d Penalty Box, TWR & XIRR"],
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
    title: "Allow once on first launch",
    icon: ShieldAlert,
    description:
      "Because Frogger is an independent, unsigned macOS app, approve it once in System Settings or Terminal below before your first launch.",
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
    market: "US Mode — USD ($)",
    folderHint: "Saves to data/",
    files: [
      {
        filename: "Portfolio_Positions.csv",
        badge: "Required",
        required: true,
        note: "Open holdings, cash/money market funds, T-bills, and pending activity.",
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
    market: "India Mode — NSE (₹)",
    folderHint: "Saves to data/india/",
    files: [
      {
        filename: "Eqportfolio.csv",
        badge: "Required · Preferred",
        required: true,
        note: "Current Equity Portfolio from ICICI Direct (legacy DematHoldings.csv also supported; Sovereign Gold Bonds SGB* / IN00* are auto-excluded).",
        columns: [
          "Symbol",
          "Qty",
          "Avg.Price",
          "LTP",
          "Market Value",
          "ISIN",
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
        filename: "OrderBook.csv",
        badge: "Optional · Live T+0",
        required: false,
        note: "Today's intraday OrderBook for same-day visibility before T+1 settlement (Executed > 0 fills overlaid & auto-deduplicated once settled).",
        columns: [
          "Date",
          "Stock",
          "Buy/Sell",
          "Executed",
          "Price",
          "Status",
          "Order Ref.",
        ],
      },
      {
        filename: "orderBook_IPO_*.csv",
        badge: "Optional · IPOs only",
        required: false,
        note: "IPO order book (Executed rows reconcile against holdings CSV; map renamed tickers in Settings).",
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
  const [downloadedPlatform, setDownloadedPlatform] =
    useState<Platform | null>(null);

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
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5 sm:gap-9 lg:gap-12">
            <a href="#" className="flex items-center gap-2.5 group shrink-0">
              <img
                src={ICON_SRC}
                alt="Frogger Logo"
                className="h-7 w-7 object-contain drop-shadow-sm transition-transform group-hover:scale-105"
              />
              <div className="flex items-baseline gap-2">
                <span className="text-base font-bold tracking-tight text-slate-900">
                  Frogger
                </span>
                <span className="hidden sm:inline-block font-mono text-xs text-slate-400">
                  {APP_VERSION}
                </span>
              </div>
            </a>

            <nav
              aria-label="Primary"
              className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600"
            >
              <a href="#views" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                7 Views
              </a>
              <a href="#rules" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                Rules
              </a>
              <a href="#setup" className="hover:text-slate-900 transition-colors whitespace-nowrap">
                Setup
              </a>
            </nav>
          </div>

          <a
            href="/piggy/"
            className="group inline-flex shrink-0 sm:min-w-[215px] items-center justify-between gap-2.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-rose-50/80 via-white to-indigo-50/80 px-3 sm:px-3.5 py-1.5 shadow-sm hover:border-indigo-300 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
          >
            <div className="flex items-center gap-2.5">
              <img
                src={PIGGY_ICON_SRC}
                alt="Piggy Logo"
                className="h-7 w-7 rounded-lg object-contain shrink-0 transition-transform group-hover:scale-105"
              />
              <div className="text-left">
                <div className="text-xs font-bold tracking-tight text-slate-900 leading-tight">
                  Try Piggy
                </div>
                <div className="hidden sm:block text-[11px] font-medium text-slate-500 leading-tight">
                  Our personal finance app
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-indigo-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </header>

      <main>
        {/* 1. Centered Hero Section */}
        <section className="hero-glow relative overflow-hidden pt-8 pb-10 sm:pt-10 sm:pb-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center justify-center gap-3">
                <img
                  src={ICON_SRC}
                  alt="Frogger Desktop App Icon"
                  className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
                />
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-none">
                  Frogger
                </h1>
              </div>

              <p className="mt-2 text-lg sm:text-xl font-semibold tracking-tight text-brand-500">
                Make the Jump.
              </p>

              <p className="mt-2.5 text-base sm:text-lg leading-relaxed text-slate-600">
                Stock &amp; ETF Research, Portfolio Dashboard, &amp; Trading Review
              </p>

              <div
                id="download-link"
                className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3"
              >
                {(["mac", "windows"] as const).map((platform) => {
                  const isPrimary = platform === detectedPlatform;
                  const isMac = platform === "mac";
                  return (
                    <a
                      key={platform}
                      href={isMac ? MAC_DOWNLOAD_URL : WIN_INSTALLER_URL}
                      onClick={() => {
                        setSetupPlatform(platform);
                        setDownloadedPlatform(platform);
                      }}
                      className={
                        isPrimary
                          ? "inline-flex w-full sm:w-auto min-w-[210px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-cta hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-all"
                          : "inline-flex w-full sm:w-auto min-w-[210px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-all"
                      }
                    >
                      {isMac ? (
                        <AppleIcon className="h-4 w-4 shrink-0" />
                      ) : (
                        <WindowsIcon className="h-4 w-4 shrink-0" />
                      )}
                      <span>
                        {isMac ? "Download for Mac" : "Download for Windows"}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-500">
                <a
                  href={USER_GUIDE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-brand-600 transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5 text-brand-500" />
                  <span>User Guide (PDF)</span>
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>
                    Safe, unsigned indie app (
                    <a
                      href="#setup"
                      className="font-medium text-slate-700 hover:text-brand-600 underline decoration-slate-300 underline-offset-2 transition-colors"
                    >
                      Setup ↓
                    </a>
                    )
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-8 sm:mt-9">
              <AppPreview />
            </div>
          </div>
        </section>

        {/* 2. The 7 Views Section */}
        <section
          id="views"
          className="border-t border-slate-200/75 bg-slate-50/60 pt-10 pb-20 sm:pt-12 sm:pb-24"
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
                  US ($) · Long &amp; Short
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <Globe className="h-3.5 w-3.5 text-brand-500" />
                  India (₹) · Long-Only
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
              /* macOS First-Launch Approval (Option 1: System Settings, Option 2: Terminal) */
              <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                    <ShieldAlert className="h-4 w-4 text-brand-500" />
                    <span>Step 3 — If macOS says Frogger cannot be opened</span>
                  </div>
                  <span className="text-xs text-slate-400">
                    One-time approval for unsigned Mac apps
                  </span>
                </div>

                {/* Option 1: System Settings */}
                <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      Option 1 — System Settings
                    </span>
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                      Easiest · No Terminal
                    </span>
                  </div>
                  <ol className="mt-2.5 list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-600">
                    <li>
                      Double-click{" "}
                      <code className="font-mono text-slate-800">Frogger.app</code>
                      , then click <strong>Done</strong> (or <strong>OK</strong>)
                      on the macOS warning popup.
                    </li>
                    <li>
                      Open <strong>System Settings → Privacy &amp; Security</strong>.
                    </li>
                    <li>
                      Scroll down to the <strong>Security</strong> section — you&rsquo;ll
                      see <em>&ldquo;Frogger&rdquo; was blocked</em>.
                    </li>
                    <li>
                      Click <strong>Open Anyway</strong>, enter your Mac password
                      (or Touch ID), and confirm <strong>Open</strong>.
                    </li>
                  </ol>
                </div>

                {/* Option 2: Terminal */}
                <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                      <Terminal className="h-3.5 w-3.5 text-brand-500" />
                      <span>
                        Option 2 — Terminal (or if macOS says &ldquo;damaged&rdquo;)
                      </span>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
                      Removes quarantine tag
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-slate-600">
                    Assumes{" "}
                    <code className="font-mono text-slate-800">Frogger.app</code>{" "}
                    is in Applications (replace the path with{" "}
                    <code className="font-mono text-slate-800">
                      ~/Downloads/Frogger.app
                    </code>{" "}
                    if it&rsquo;s still in Downloads):
                  </p>

                  <div className="mt-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5">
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

                  <p className="mt-2 text-xs text-slate-500">
                    After either option, double-clicking Frogger opens it
                    normally without any warning.
                  </p>
                </div>
              </div>
            ) : (
              /* Windows First-Launch Approval (Option 1: SmartScreen, Option 2: File Properties) */
              <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                    <ShieldAlert className="h-4 w-4 text-brand-500" />
                    <span>Step 2 — If Windows blocks or warns on first launch</span>
                  </div>
                  <span className="text-xs text-slate-400">
                    One-time approval for unsigned Windows apps
                  </span>
                </div>

                {/* Option 1: SmartScreen */}
                <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      Option 1 — SmartScreen prompt
                    </span>
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                      Easiest
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700">
                    <span className="rounded-md bg-slate-50 px-2.5 py-1 font-medium text-slate-800 ring-1 ring-slate-200/80">
                      Windows protected your PC
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      →
                    </span>
                    <span className="rounded-md bg-slate-50 px-2.5 py-1 font-medium text-slate-800 ring-1 ring-slate-200/80">
                      Click &ldquo;More info&rdquo;
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      →
                    </span>
                    <span className="rounded-md bg-brand-50 px-2.5 py-1 font-semibold text-brand-700 ring-1 ring-brand-200">
                      Click &ldquo;Run anyway&rdquo;
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs text-slate-500">
                    If Edge or Chrome warns that the file isn&rsquo;t commonly
                    downloaded, click the menu (···) → <strong>Keep</strong> →{" "}
                    <strong>Keep anyway</strong>.
                  </p>
                </div>

                {/* Option 2: File Properties */}
                <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      Option 2 — File Properties (if &ldquo;Run anyway&rdquo;
                      doesn&rsquo;t appear)
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
                      Removes download block
                    </span>
                  </div>

                  <ol className="mt-2.5 list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-600">
                    <li>
                      Right-click{" "}
                      <code className="font-mono text-slate-800">
                        Frogger-Setup-x64.exe
                      </code>{" "}
                      (or{" "}
                      <code className="font-mono text-slate-800">
                        Frogger-Windows-x64.zip
                      </code>{" "}
                      before unzipping) and click <strong>Properties</strong>.
                    </li>
                    <li>
                      At the bottom of the <strong>General</strong> tab next to{" "}
                      <em>Security</em>, check <strong>Unblock</strong>.
                    </li>
                    <li>
                      Click <strong>Apply</strong>, then <strong>OK</strong>.
                    </li>
                    <li>
                      Double-click the file again — it will run without the
                      download block.
                    </li>
                  </ol>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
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
                      Step-by-step walkthrough covering how to format and import brokerage CSVs, all 7 sidebar tabs, daily signals, and keyboard shortcuts.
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
                      Try Frogger safely with fictional positions and trades first, or use these minimal CSV templates to format exports from your brokerage.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100">
                    <a
                      href={US_SAMPLE_CSVS_URL}
                      download="frogger-sample-csvs-us.zip"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-brand-600 transition-colors"
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" />
                      <span>US Sample CSVs (.zip)</span>
                    </a>
                    <a
                      href={INDIA_SAMPLE_CSVS_URL}
                      download="frogger-sample-csvs-india.zip"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-brand-300 hover:bg-slate-50 transition-colors"
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" />
                      <span>India Sample CSVs (.zip)</span>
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
                    <span>View required CSV columns &amp; format</span>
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

      {/* Unobtrusive Post-Download First-Launch Tip */}
      {downloadedPlatform && (
        <aside
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-slate-200/90 bg-white p-4 shadow-window"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Downloading Frogger for{" "}
                {downloadedPlatform === "mac" ? "macOS" : "Windows"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDownloadedPlatform(null)}
              aria-label="Dismiss download tip"
              className="-mt-1 -mr-1 inline-flex items-center justify-center rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {downloadedPlatform === "mac"
              ? "Unzip and drag Frogger.app to Applications. On first open, approve once in System Settings → Privacy & Security → Open Anyway."
              : 'Run the installer. If Windows SmartScreen prompts on first run, click "More info" → "Run anyway".'}
          </p>

          <a
            href="#setup"
            onClick={() => setDownloadedPlatform(null)}
            className="mt-2.5 inline-flex items-center text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            Full setup instructions →
          </a>
        </aside>
      )}
    </div>
  );
}
