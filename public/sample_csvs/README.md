# Frogger Dummy Sample CSVs (Essential Columns Only)

These fictional sample CSV files show the **minimum essential columns** Frogger needs when importing data for **US (Fidelity)** or **India (ICICI Direct)**—useful if you export from another broker or want to verify your CSV format.

---

## US Mode (`sample_csvs/us/` → import into `data/`)

### 1. `Portfolio_Positions.csv` *(Required)*
Snapshot of current open holdings, cash/money market funds, T-bills, and pending activity.
- **`Account name`** — Account label (e.g., `Individual`, `Roth IRA`)
- **`Symbol`** — Ticker (`AAPL`), cash symbol (`SPAXX**`), 9-char CUSIP (`912797TM9`), or `Pending activity`
- **`Description`** — Security or money market description (used to detect money market funds)
- **`Quantity`** — Share count (positive for Long, negative for Short; optional on cash/pending rows)
- **`Current value`** — Dollar value (used for cash/money market/T-bills/pending activity)
- **`Cost basis total`** — Total cost basis (fallback if trade history is unavailable)
- **`Average cost basis`** — Per-share cost basis (fallback if trade history is unavailable)
- **`Type`** — `Cash`, `Margin`, or `Short`

### 2. `Accounts_History.csv` *(Required for Trade Audit & cost-basis history)*
Export from Fidelity with **Orders** + **Dividends/Interest** checked.
- **`Run Date`** — Trade or event date (`MM/DD/YYYY`)
- **`Account`** — Account label matching `Portfolio_Positions.csv`
- **`Action`** — Fidelity action text (`YOU BOUGHT ...`, `YOU SOLD ...`, `YOU SOLD SHORT SALE ...`, `YOU BOUGHT SHORT COVER ...`, `DIVIDEND RECEIVED ...`, `REINVESTMENT ...`)
- **`Symbol`** — Ticker symbol
- **`Type`** — `Cash`, `Margin`, or `Short`
- **`Price ($)`** — Execution or reinvestment price per share
- **`Quantity`** — Signed or unsigned share quantity
- **`Amount ($)`** — Net dollar amount (used for exact DRIP cost and cash-flow detection)

### 3. `portfolio_totals_history.csv` *(Optional — auto-created by Frogger in `data/`)*
Month-end Net Asset Value history used for the benchmark growth chart (place directly in `data/` if seeding historical totals; do not upload via the `Import CSVs` button).
- **`Date`** — `YYYY-MM-DD`
- **`Total`** — Portfolio total value in USD

---

## India Mode (`sample_csvs/india/` → import into `data/india/`)

### 1. `DematHoldings.csv` *(Required)*
Current Demat holdings from ICICI Direct (Sovereign Gold Bonds `SGB*` / `IN00*` are auto-excluded).
- **`Stock Name`** — Company name (also helps match IPO allotments)
- **`Stock`** — NSE ticker symbol (`RELIANCE`, `TCS`)
- **`ISIN`** — Security ISIN
- **`Allocated Quantity`** — Free shares in Demat
- **`Blocked for Trade`** — Shares blocked for open orders
- **`Block For Margin`** — Shares pledged for margin
- **`Current Market Price`** — Latest price (fallback if live quote unavailable)
- **`Market Value`** — Total holding value

### 2. `orderBook_Equity_*.csv` *(Required)*
Executed equity buy/sell orders from ICICI Direct (you can import multiple date-range files; Frogger deduplicates by `Order Ref.`).
- **`Date`** — Trade date (`DD-MMM-YY`, e.g., `20-Nov-26`)
- **`Stock`** — NSE ticker symbol
- **`Action`** — `Buy` or `Sell`
- **`Qty`** — Share quantity
- **`Price`** — Execution price per share
- **`Trade Value`** — `Qty × Price`
- **`Order Ref.`** — Unique order ID for deduplicating overlapping CSV exports
- **`Brokerage Incl. Taxes`** — Total brokerage & statutory charges

### 3. `orderBook_IPO_*.csv` *(Optional — needed only if you hold IPO shares)*
IPO order book from ICICI Direct (`Executed` rows are reconciled against `DematHoldings.csv`).
- **`COMP NAME`** — Company & IPO code (e.g., `"ITC LIMITED : ITC"`)
- **`STATUS DESC`** — Must be `Executed` to count
- **`Amount Payable`** — Total allotment amount in INR
- **`Order Date`** — Allotment/order date (`DD-MMM-YYYY HH:MM:SS`)
