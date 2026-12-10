import { useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  Check,
  Copy,
  Database,
  DollarSign,
  FolderInput,
  Globe,
  GraduationCap,
  HardDrive,
  LayoutGrid,
  PackageOpen,
  PieChart,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Terminal,
  X,
} from "lucide-react";
import { PiggyPreview } from "./components/PiggyPreview";

declare const __PIGGY_VERSION__: string;
declare const __APP_VERSION__: string;

const PIGGY_ASSET_VERSION =
  typeof __PIGGY_VERSION__ !== "undefined" ? __PIGGY_VERSION__ : "2.0.0";
const PIGGY_VERSION = `v${PIGGY_ASSET_VERSION}`;
const FROGGER_ASSET_VERSION =
  typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.4.0";

const PIGGY_RELEASE_URL = `https://github.com/ravimetric/frogger-web/releases/download/piggy-${PIGGY_VERSION}/Piggy.zip`;
const PIGGY_ICON_SRC = `/piggy-icon.png?v=${PIGGY_ASSET_VERSION}`;
const FROGGER_ICON_SRC = `/frogger-icon.png?v=${FROGGER_ASSET_VERSION}`;
const XATTR_COMMAND = "xattr -cr /Applications/Piggy.app";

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

const PIGGY_FEATURES = [
  {
    name: "Executive Overview",
    icon: LayoutGrid,
    badge: "Dual-Currency",
    description:
      "See Total Net Worth across India and the US in INR (₹), INR (₹k), or USD ($), alongside India monthly burn rate, Regular vs. One-time cash flow, rebalancing gaps, and frozen-FX trajectory.",
    highlights: ["INR / ₹k / USD Toggle", "Combined Annual Burn", "Frozen-FX Trajectory"],
  },
  {
    name: "India Budget & Expenses",
    icon: ArrowLeftRight,
    badge: "Strictly INR (₹)",
    description:
      "Fast multi-row batch entry defaulting to Today + UPI, 4-donut All vs. Regular YoY analytics, an interactive 12-month category matrix, and a household scratchpad with one-click conversion.",
    highlights: ["UPI Batch Entry", "4-Donut YoY Analytics", "Monthly Matrix & Scratchpad"],
  },
  {
    name: "US Expenses (USD)",
    icon: DollarSign,
    badge: "Separate USD Track",
    description:
      "Upload Citibank Checking & Credit Card CSVs (plus custom column mapping) with SHA-256 duplicate detection, auto-ignored internal card autopays, and reusable merchant keyword rules.",
    highlights: ["Citibank CSV Presets", "Auto Dedup & Transfer Filter", "Merchant Keyword Rules"],
  },
  {
    name: "Portfolio & Assets",
    icon: PieChart,
    badge: "Snapshots & Rebalancing",
    description:
      "Track Cash, Gold, Real Estate, and Stocks across India and the US with inline balance editing, a bulk sheet editor, target allocation deltas, and immutable dated monthly snapshots.",
    highlights: ["Country × Asset Matrix", "Bulk Sheet Editor", "Dated Monthly Snapshots"],
  },
  {
    name: "Kids' Accounts",
    icon: GraduationCap,
    badge: "INR · USD · EUR",
    description:
      "Automatically derive each child's earmarked percentage from linked Fidelity accounts, preview live INR/USD/EUR school & college fee adjustments with frozen FX rates, and track monthly MF SIPs.",
    highlights: ["Auto-Linked Pool %", "Live FX Fee Preview", "Immutable Audit Log"],
  },
  {
    name: "Home Wi-Fi Phone Companion",
    icon: Smartphone,
    badge: "LAN + Household PIN",
    description:
      "Optionally toggle Home Wi-Fi access in Settings to log daily UPI expenses from your phone's browser via QR code — protected by a local Household PIN while localhost stays frictionless.",
    highlights: ["QR Code Pairing", "Household PIN Gate", "Local Network Only"],
  },
];

const PRIVACY_PILLARS = [
  {
    title: "Single Local SQLite Database",
    tag: "~/Library/Application Support/Piggy",
    icon: Database,
    summary:
      "All expenses, assets, snapshots, and rules live in one SQLite WAL file outside the app bundle — with automatic daily backups (retaining the last 30) and one-click CSV or raw DB export.",
    metrics: ["Daily Auto-Backups", "Automatic Migrations", "Full CSV & DB Export"],
  },
  {
    title: "Zero Cloud, Zero Bank Logins",
    tag: "100% Offline-First",
    icon: ShieldCheck,
    summary:
      "No accounts, no Supabase/Firebase, no Plaid bank scraping, and zero telemetry. The only optional network request fetches public read-only USD/INR and EUR/USD rates with offline fallback.",
    metrics: ["Zero Telemetry", "No Bank Credentials", "Offline FX Fallback"],
  },
  {
    title: "Demo Mode Ready Out of the Box",
    tag: "Clear Demo Data Anytime",
    icon: HardDrive,
    summary:
      "Launches immediately with realistic dummy cross-border household data so you can explore every chart and workflow — then wipe the demo rows in Settings with one click while keeping your categories.",
    metrics: ["Zero Setup Required", "1-Click Clear Demo", "Self-Contained Mac App"],
  },
];

const MAC_SETUP_STEPS = [
  {
    step: "01",
    title: "Unzip the download",
    icon: PackageOpen,
    description:
      "Download Piggy.zip from the button above and double-click it in Finder to extract Piggy.app.",
  },
  {
    step: "02",
    title: "Drag to Applications",
    icon: FolderInput,
    description:
      "Move Piggy.app into your macOS Applications folder. No Node.js, Homebrew, or terminal setup is needed.",
  },
  {
    step: "03",
    title: "Allow once on first launch",
    icon: ShieldAlert,
    description:
      "Because Piggy is an independent, unsigned macOS app, approve it once in System Settings or Terminal below before your first launch.",
  },
];

export default function PiggyPage() {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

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
                src={PIGGY_ICON_SRC}
                alt="Piggy Logo"
                className="h-7 w-7 rounded-lg object-contain drop-shadow-sm transition-transform group-hover:scale-105"
              />
              <div className="flex items-baseline gap-2">
                <span className="text-base font-bold tracking-tight text-slate-900">
                  Piggy
                </span>
                <span className="hidden sm:inline-block font-mono text-xs text-slate-400">
                  {PIGGY_VERSION}
                </span>
              </div>
            </a>

            <nav
              aria-label="Primary"
              className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600"
            >
              <a
                href="#features"
                className="hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                Features
              </a>
              <a
                href="#privacy"
                className="hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                Privacy
              </a>
              <a
                href="#setup"
                className="hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                Mac Setup
              </a>
            </nav>
          </div>

          <a
            href="/"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:border-brand-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-brand-600" />
            <img
              src={FROGGER_ICON_SRC}
              alt="Frogger Logo"
              className="h-4 w-4 object-contain"
            />
            <span>Frogger</span>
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
                  src={PIGGY_ICON_SRC}
                  alt="Piggy Desktop App Icon"
                  className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-2xl object-contain drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
                />
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-none">
                  Piggy
                </h1>
              </div>

              <p className="mt-2 text-lg sm:text-xl font-semibold tracking-tight text-indigo-600">
                100% Local Personal Finance.
              </p>

              <p className="mt-2.5 text-base sm:text-lg leading-relaxed text-slate-600">
                Dual-Currency (INR &amp; USD) Budgeting, Portfolio &amp; Net Worth,
                and Kids&apos; Accounts — Private on Your Mac.
              </p>

              <div
                id="download-link"
                className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3"
              >
                <a
                  href={PIGGY_RELEASE_URL}
                  onClick={() => setDownloaded(true)}
                  className="inline-flex w-full sm:w-auto min-w-[220px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)] hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
                >
                  <AppleIcon className="h-4 w-4 shrink-0" />
                  <span>Download for Mac</span>
                </a>
              </div>

              <p className="mt-2.5 text-xs text-slate-500">
                Apple Silicon (M1–M4) · macOS 13+ · Self-contained app (no Node.js
                or cloud setup required)
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                  <Database className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Local SQLite DB · Zero Cloud</span>
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>
                    Safe, unsigned indie app (
                    <a
                      href="#setup"
                      className="font-medium text-slate-700 hover:text-indigo-600 underline decoration-slate-300 underline-offset-2 transition-colors"
                    >
                      Setup ↓
                    </a>
                    )
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-8 sm:mt-9">
              <PiggyPreview />
            </div>
          </div>
        </section>

        {/* 2. Features Section */}
        <section
          id="features"
          className="border-t border-slate-200/75 bg-slate-50/60 pt-10 pb-20 sm:pt-12 sm:pb-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                  Cross-Border Household Workspace
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Six modules built for India + US household finance
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Keep Indian monthly UPI budgets cleanly separated from USD
                  Citibank tracking, while uniting assets, rebalancing, and
                  kids&apos; accounts in one calm desktop app.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <Globe className="h-3.5 w-3.5 text-indigo-600" />
                  India Budget (₹)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                  <Globe className="h-3.5 w-3.5 text-indigo-600" />
                  US Expenses &amp; Assets ($)
                </span>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PIGGY_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.name}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-soft"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                          {feature.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                        {feature.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {feature.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                      {feature.highlights.map((tag) => (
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

        {/* 3. Privacy & Architecture Section */}
        <section
          id="privacy"
          className="border-t border-slate-200/75 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Local-First Architecture
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Your family numbers never leave your Mac
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Built from day one with strict local-only storage, frozen-FX
                historical accuracy, and automatic SQLite backups.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PRIVACY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 transition-colors hover:border-indigo-300/80 hover:bg-white hover:shadow-soft"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/80">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700 truncate max-w-[200px]">
                          {pillar.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-200/70">
                      {pillar.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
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
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                First-Run Mac Setup
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Running in under a minute
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Self-contained native macOS app ({PIGGY_VERSION}) for Apple
                Silicon. Your financial data stays 100% local in{" "}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-700 ring-1 ring-slate-200">
                  ~/Library/Application Support/Piggy
                </code>
                .
              </p>
            </div>

            {/* 3 Numbered Steps */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {MAC_SETUP_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-indigo-600">
                        STEP {item.step}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-600 ring-1 ring-slate-200/70">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* macOS Gatekeeper Instructions Card */}
            <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-soft">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Why macOS shows a one-time Gatekeeper warning
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    How to open an unsigned indie Mac app safely
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Piggy is distributed outside the Mac App Store without a
                    paid Apple notarization certificate, so macOS Gatekeeper
                    asks you to confirm the first launch:
                  </p>
                  <ol className="mt-3 space-y-1.5 text-sm text-slate-700 list-decimal list-inside">
                    <li>
                      Try opening <strong>Piggy</strong> from Applications
                      once and click <strong>Done</strong> on the dialog.
                    </li>
                    <li>
                      Open <strong>System Settings → Privacy &amp; Security</strong>
                      , scroll to Security, and click <strong>Open Anyway</strong>
                      .
                    </li>
                  </ol>
                </div>

                {/* Optional Terminal Shortcut */}
                <div className="w-full lg:max-w-sm rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-100">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                      <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                      Or clear quarantine in Terminal
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCommand}
                      className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950/70 px-3 py-2.5 font-mono text-xs text-indigo-300 select-all">
                    <code>{XATTR_COMMAND}</code>
                  </pre>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                    Run once after moving{" "}
                    <code className="text-slate-300">Piggy.app</code> to{" "}
                    <code className="text-slate-300">/Applications</code>.
                  </p>
                </div>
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
              src={PIGGY_ICON_SRC}
              alt="Piggy"
              className="h-7 w-7 rounded-lg object-contain"
            />
            <span className="text-sm font-semibold text-slate-900">Piggy</span>
            <span className="text-sm text-slate-400">
              © {new Date().getFullYear()} Piggy · Built by the maker of{" "}
              <a
                href="/"
                className="font-medium text-slate-600 hover:text-brand-600 underline decoration-slate-300 underline-offset-2"
              >
                Frogger
              </a>
            </span>
          </div>

          <p className="text-xs text-slate-500 max-w-md sm:text-right">
            Piggy is a local-first personal finance tracker — not tax, legal,
            or financial advice.
          </p>
        </div>
      </footer>

      {/* Unobtrusive Post-Download First-Launch Tip */}
      {downloaded && (
        <aside
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-slate-200/90 bg-white p-4 shadow-window"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Downloading Piggy for macOS</span>
            </div>
            <button
              type="button"
              onClick={() => setDownloaded(false)}
              aria-label="Dismiss download tip"
              className="-mt-1 -mr-1 inline-flex items-center justify-center rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Unzip and drag Piggy.app to Applications. On first open, approve
            once in System Settings → Privacy &amp; Security → Open Anyway.
          </p>

          <a
            href="#setup"
            onClick={() => setDownloaded(false)}
            className="mt-2.5 inline-flex items-center text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            Full setup instructions →
          </a>
        </aside>
      )}
    </div>
  );
}
