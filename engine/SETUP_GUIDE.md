# Apex Algo Trading Engine — Beginner Setup Guide

This guide walks you through every step of installing and running the Apex Algo Trading Engine. No coding experience needed — just the ability to copy and paste commands.

---

## Table of Contents

1. [What You Need](#1-what-you-need)
2. [Step 1: Open Your Terminal](#2-step-1-open-your-terminal)
3. [Step 2: Clone the Engine](#3-step-2-clone-the-engine)
4. [Step 3: Run the One-Command Installer](#4-step-3-run-the-one-command-installer)
5. [Step 4: Run the Demo](#5-step-4-run-the-demo)
6. [Step 5: Customize the Engine](#6-step-5-customize-the-engine)
7. [Step 6: Paper Trading](#7-step-6-paper-trading)
8. [Step 7: Going Live with a Broker](#8-step-7-going-live-with-a-broker)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. What You Need

| What | Why |
|------|-----|
| A computer (Mac, Windows, or Linux) | To run the engine |
| Python 3.10 or newer | The engine is written in Python |
| 8 GB of RAM (memory) | TensorFlow machine learning models need it |
| 5 GB of free disk space | For the engine, data cache, and models |
| Internet connection | To fetch market data from Yahoo Finance |

### How to check if you have Python

**Mac:** Open Terminal and type:
```
python3 --version
```
You should see something like `Python 3.12.3`. If you get "command not found", install Python from [python.org](https://www.python.org/downloads/).

**Windows:** Open Command Prompt and type:
```
python --version
```
If you get "not recognized", install Python from [python.org](https://www.python.org/downloads/) — make sure to check "Add Python to PATH" during installation.

---

## 2. Step 1: Open Your Terminal

The terminal (also called "command line" or "shell") is where you type commands. It looks like a text-only window with a blinking cursor.

### Mac
Press `Cmd + Space`, type **Terminal**, and press Enter. You'll see a window that says something like:
```
MacBook-Pro:~ yourname$
```

### Windows
Press the **Windows key**, type **Command Prompt**, and press Enter. You'll see a window that says:
```
C:\Users\yourname>
```

> **Tip:** If you're on Windows, we recommend installing **Windows Subsystem for Linux (WSL)** for the best experience. Search "Turn Windows features on or off" and enable "Windows Subsystem for Linux", then install Ubuntu from the Microsoft Store. But regular Command Prompt works too.

### Linux
Open your terminal app (usually `Ctrl + Alt + T`). You'll see:
```
yourname@computer:~$
```

---

## 3. Step 2: Clone the Engine

"Cloning" means downloading a copy of the engine from GitHub to your computer.

Copy and paste this exact command into your terminal, then press Enter:

```bash
git clone https://github.com/Flowbase23/Apex-Algo.git
```

### What you'll see

```
Cloning into 'Apex-Algo'...
remote: Enumerating objects: 110, done.
remote: Counting objects: 100% (110/110), done.
Receiving objects: 100% (110/110), 143.34 KiB | 5.31 MiB/s, done.
Resolving deltas: 100% (8/8), done.
```

**What this means:** Git downloaded the entire Apex Algo project to a new folder called `Apex-Algo`.

Now move into the engine folder:

```bash
cd Apex-Algo/engine
```

**What this does:** `cd` means "change directory" — you're now inside the engine folder where all the trading code lives.

To confirm you're in the right place, type:

```bash
ls
```

You should see files like `README.md`, `setup.sh`, `demo.py`, `requirements.txt`, and folders like `config/`, `data/`, `models/`.

---

## 4. Step 3: Run the One-Command Installer

The `setup.sh` script does everything for you — creates a virtual environment, installs all Python packages, and runs a quick test to make sure things work.

### Mac / Linux

```bash
chmod +x setup.sh
./setup.sh
```

**What `chmod +x` does:** Makes the script executable (run-able). You only need to do this once.

### Windows (Command Prompt)

```cmd
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python -m pytest tests\test_imports.py -v
```

### What you'll see

The installer runs through 5 steps. Here's exactly what to expect:

```
╔══════════════════════════════════════════════════════════════╗
║        Apex Algo Trading Engine — Setup                     ║
╚══════════════════════════════════════════════════════════════╝

[1/5] Checking Python installation ...
  ✓ Found Python 3.12.3

[2/5] Creating virtual environment ...
  ✓ Virtual environment created at venv/

[3/5] Installing Python dependencies ...
  ✓ Dependencies installed

[4/5] Setting up environment ...
  ✓ Created .env from .env.example
    → Edit .env to add your Alpha Vantage / Polygon.io API keys
  ✓ Runtime directories created (data_cache/, logs/)

[5/5] Verifying installation (import tests) ...
```

Then you'll see a list of tests passing:

```
tests/test_imports.py::test_config PASSED
tests/test_imports.py::test_data_fetcher PASSED
tests/test_imports.py::test_data_processor PASSED
... (11 tests total, all should say PASSED)

╔══════════════════════════════════════════════════════════════╗
║  ✓  Setup complete! The engine is ready.                    ║
╚══════════════════════════════════════════════════════════════╝
```

**What "virtual environment" means:** It's an isolated sandbox for Python packages. This keeps the engine's dependencies separate from anything else on your computer so nothing conflicts.

**If any test says FAILED:** Skip to the [Troubleshooting](#9-troubleshooting) section at the bottom.

---

## 5. Step 4: Run the Demo

The demo script fetches real S&P 500 futures data, trains machine learning models, runs a backtest, and shows you the results. It's the quickest way to verify everything works.

### Activate the virtual environment first

```bash
source venv/bin/activate
```

**Windows (Command Prompt):**
```cmd
venv\Scripts\activate
```

You'll know it worked when your terminal prompt changes to show `(venv)` at the beginning:
```
(venv) yourname@computer:~/Apex-Algo/engine$
```

### Run the demo

```bash
python demo.py
```

### What you'll see (and what it means)

The demo runs through 6 steps. Here's how to read the output:

```
====================================================================
  Apex Algo Trading Engine  —  Automated Strategy Demo
  S&P 500 E-mini Futures (ES)  |  Daily Bars  |  2 Years
====================================================================
```
This is the header. It tells you it's testing S&P 500 E-mini futures using 2 years of daily price bars.

```
[1/6] Fetching S&P 500 E-mini data from Yahoo Finance ...
       Ticker: ES=F
       504 bars loaded
       Date range: 2024-07-15  →  2026-07-14
       Price range: $5200.34  —  $6350.21
       Latest close: $6245.89
```
**What this means:** The engine connected to Yahoo Finance, downloaded 504 days of S&P 500 futures price data (open, high, low, close, volume).

```
[2/6] Engineering technical indicators ...
       480 bars with 28 features:
       SMA(5,10,20,50,200)  |  EMA(8,12,21,26)
       RSI(14)  |  MACD(12,26,9)  |  Bollinger(20,2)
       ATR(14)  |  Volume indicators  |  Price features
```
**What this means:** The engine calculated 28 technical indicators from the raw price data. These are the "features" the AI models will learn from.

```
[3/6] Creating prediction targets (next-day direction) ...
       UP (buy):     182 bars
       FLAT:         148 bars
       DOWN (sell):  150 bars
```
**What this means:** The engine labeled each day as "price went up", "stayed flat", or "price went down". This is what the models will try to predict.

```
[4/6] Training machine learning models ...

       ── Random Forest ──
       Test accuracy: 0.542

       ── Neural Network ──
       Test accuracy: 0.531

       ── Ensemble (RF + Rules) ──
       Test accuracy: 0.558
```
**What this means:** Two AI models (Random Forest and Neural Network) were trained on 80% of the data and tested on the remaining 20%. An accuracy of 0.542 means it was right 54.2% of the time. For financial prediction, anything above ~52% on out-of-sample data is meaningful. The Ensemble combines both models with rule-based signals.

```
[5/6] Running backtest with ML + rule-based signals ...
[6/6] Performance summary:

  ┌──────────────────────────────────────────────────┐
  │                 PERFORMANCE REPORT                │
  ├──────────────────────────────────────────────────┤
  │  Total Return                    +12.45%         │
  │  Sharpe Ratio                      1.234         │
  │  Win Rate                         62.5%          │
  │  Max Drawdown                     -4.21%         │
  │  Number of Trades                    24          │
  │  Profit Factor                     1.856         │
  │  Final Capital                $112,450.00        │
  └──────────────────────────────────────────────────┘
```
**What the KPIs mean:**
- **Total Return:** How much your $100,000 grew (or shrank) over 2 years
- **Sharpe Ratio:** Risk-adjusted returns. Above 1.0 is good, above 2.0 is excellent
- **Win Rate:** What percentage of trades made money
- **Max Drawdown:** The worst peak-to-trough loss. Lower is better
- **Profit Factor:** Gross profit ÷ gross loss. Above 1.0 means the strategy is profitable

> **Note:** Your numbers will differ because you're running it with current market data. The demo fetches real live data from Yahoo Finance. If Yahoo Finance is unreachable, it falls back to synthetic (fake) data and will clearly tell you: `"⚠ No data from yfinance. Generating synthetic data..."`

---

## 6. Step 5: Customize the Engine

Now that the demo works, you'll want to customize which markets you trade, your risk limits, and other settings. You do this by editing two files.

### File 1: `config/settings.py` — Trading Rules

Open this file in any text editor (Notepad, TextEdit, VS Code, etc.):

```
Apex-Algo/engine/config/settings.py
```

Here are the lines you'll most likely want to change:

#### Which markets to trade (lines 42-43)

```python
DEFAULT_FUTURES = ["ES", "NQ"]       # line 42 — futures to trade
DEFAULT_FOREX = ["EURUSD"]            # line 43 — forex pairs to trade
```

**Available futures:** `"ES"` (S&P 500), `"NQ"` (Nasdaq), `"CL"` (Crude Oil), `"GC"` (Gold)

**Available forex:** `"EURUSD"`, `"GBPUSD"`, `"USDJPY"`

**Example — trade only Gold and EUR/USD:**
```python
DEFAULT_FUTURES = ["GC"]
DEFAULT_FOREX = ["EURUSD"]
```

#### Trading hours (lines 20-25)

```python
TRADING_HOURS = {
    "start": "09:30",  # Eastern Time — when to start trading
    "end": "16:00",    # Eastern Time — when to stop trading
}
TRADING_TIMEZONE = "US/Eastern"
TRADING_DAYS = [0, 1, 2, 3, 4]  # Monday=0 through Friday=4
```

**Example — trade only the morning session:**
```python
TRADING_HOURS = {"start": "09:30", "end": "12:00"}
```

#### Risk limits (lines 66-80)

These are the safety rails. The engine will NEVER exceed these limits:

```python
MAX_POSITION_SIZE_PCT = 0.02     # line 67 — max 2% of account per trade
MAX_DAILY_DRAWDOWN_PCT = 0.05    # line 69 — stop trading if down 5% in a day
STOP_LOSS_ATR_MULTIPLIER = 2.0   # line 76 — stop-loss = 2× average true range
TAKE_PROFIT_ATR_MULTIPLIER = 3.0 # line 79 — take-profit = 3× ATR
```

**What "ATR" means:** Average True Range — a measure of how much the price typically moves. If ATR is 50 points and your multiplier is 2.0, your stop-loss is 100 points from your entry.

### File 2: `.env` — API Keys and Secrets

Open this file:
```
Apex-Algo/engine/.env
```

This file stores your private API keys. It was created for you by `setup.sh` (copied from `.env.example`). **Never share this file or commit it to GitHub.**

Here's what it looks like with explanations:

```bash
# --- Data Source API Keys ---
# Yahoo Finance works for free. Uncomment these lines if you have
# premium data subscriptions (remove the # at the start of the line).
#ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key    # line 12
#POLYGON_API_KEY=your_polygon_key                 # line 13

# --- Risk Management ---
# You can also set these here instead of editing settings.py.
# The .env file values override the defaults in settings.py.
MAX_POSITION_SIZE_PCT=0.02       # line 17 — 2% max per trade
MAX_DAILY_DRAWDOWN_PCT=0.05      # line 20 — stop at 5% daily loss
MAX_LEVERAGE=1.0                 # line 23 — no leverage by default

# --- Paper Trading ---
PAPER_STARTING_CAPITAL=100000    # line 33 — simulated account size
PAPER_COMMISSION_PER_TRADE=2.50  # line 36 — $2.50 per trade
```

**To use Alpha Vantage (free API key):**
1. Go to https://www.alphavantage.co/support/#api-key and get a free key
2. Uncomment line 12 and paste your key:
   ```
   ALPHA_VANTAGE_API_KEY=A1B2C3D4E5F6G7H8
   ```
3. In `config/settings.py`, change line 47 to: `ENABLE_ALPHA_VANTAGE = True`

### How to change the demo symbol

Open `demo.py` and find **line 37**:

```python
yahoo_symbol = get_yahoo_symbol("futures", "ES")
```

Change `"ES"` to any supported symbol:

```python
yahoo_symbol = get_yahoo_symbol("futures", "NQ")    # Nasdaq futures
yahoo_symbol = get_yahoo_symbol("futures", "GC")    # Gold futures
yahoo_symbol = get_yahoo_symbol("futures", "CL")    # Crude Oil futures
yahoo_symbol = get_yahoo_symbol("forex", "EURUSD")  # Euro/US Dollar
```

To change the timeframe, find **line 40**:

```python
df = fetch_yfinance(yahoo_symbol, timeframe="1d", period="2y")
```

Available timeframes: `"1m"`, `"5m"`, `"15m"`, `"1h"`, `"1d"`  
Available periods: `"7d"`, `"30d"`, `"60d"`, `"6mo"`, `"1y"`, `"2y"`, `"5y"`

**Example — 1-hour bars for the last 6 months:**
```python
df = fetch_yfinance(yahoo_symbol, timeframe="1h", period="6mo")
```

---

## 7. Step 6: Paper Trading

Paper trading lets you test the strategy with fake money before risking real capital. The engine simulates order fills, tracks P&L, and enforces your risk limits — all without connecting to a broker.

### Start a paper trading session

Create a new file called `paper_demo.py` in the engine folder and paste this:

```python
"""
Paper Trading Demo — run this to test the strategy with simulated money.
Usage: python paper_demo.py
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from paper_trading.simulator import PaperSimulator

# 1. Start with $100,000 in fake money
print("Starting paper trading with $100,000 simulated account...")
sim = PaperSimulator(initial_capital=100_000)
snapshot = sim.start()

print(f"Account ready: ${snapshot['equity']:,.2f}")

# 2. Place a simulated buy order for 1 S&P 500 contract at $6,000
print("\nPlacing order: BUY 1 ES @ $6,000...")
order = sim.place_order("ES", "buy", quantity=1, price=6000.0)

print(f"Order filled: {order.status}")
print(f"Filled price: ${order.filled_price:,.2f}")

# 3. Check your account
snapshot = sim.snapshot()
print(f"\nAccount snapshot:")
print(f"  Cash:         ${snapshot['cash']:,.2f}")
print(f"  Equity:       ${snapshot['equity']:,.2f}")
print(f"  Total P&L:    ${snapshot['total_pnl']:,.2f}")
print(f"  Open positions: {snapshot['open_positions']}")

# 4. Simulate the price moving up by 50 points — sell for profit
print("\nPrice moved up! Selling for profit...")
profit_order = sim.place_order("ES", "sell", quantity=1, price=6050.0)

# 5. Final results
final = sim.snapshot()
print(f"\nFinal results:")
print(f"  Final equity:  ${final['equity']:,.2f}")
print(f"  Profit:        ${final['total_pnl']:,.2f}")
print(f"  Return:        {final['total_return_pct']:.2f}%")
print(f"  Trades made:   {final['num_trades']}")

sim.stop()
print("\nPaper session ended. Trade journal saved to logs/paper_journal.json")
```

Run it:

```bash
python paper_demo.py
```

### What you'll see

```
Starting paper trading with $100,000 simulated account...
Account ready: $100,000.00

Placing order: BUY 1 ES @ $6,000...
Order filled: filled
Filled price: $6,000.00

Account snapshot:
  Cash:         $93,997.50
  Equity:       $100,000.00
  Total P&L:    $0.00
  Open positions: {'ES': {'direction': 'LONG', 'quantity': 1, ...}}

Price moved up! Selling for profit...

Final results:
  Final equity:  $100,047.50
  Profit:        $47.50
  Return:        0.05%
  Trades made:   1

Paper session ended. Trade journal saved to logs/paper_journal.json
```

**What happened:**
1. You started with $100,000
2. You bought 1 ES contract at $6,000 (costs $6,000 + $2.50 commission from your cash)
3. The price rose to $6,050 — a 50-point gain
4. You sold for a $50 profit minus $2.50 commission = **$47.50 net profit**

**What "equity" means:** Your total account value = cash + value of open positions. When you have an open position, equity goes up and down with the market.

**To run automated paper trading** (the engine generates signals and executes trades itself), you'd connect a live data feed and call `sim.process_bar()` on each new price bar. This is more advanced — the demo above shows the manual approach.

---

## 8. Step 7: Going Live with a Broker

> ⚠️ **Important:** The live trading adapters are **stubs** (placeholder code). Before real money can be traded, a developer needs to implement the broker-specific connection logic. The engine provides the interface — the actual order routing must be wired up to your broker.

### Paper trade first

Before going live, we recommend:

1. **Run the demo at least 10 times** on different symbols to understand the strategy's behavior
2. **Paper trade for at least 2 weeks** during market hours
3. **Review your trade journal** — open `logs/paper_journal.json` to see every simulated trade
4. **Start small** — when you go live, begin with 1 micro contract (MES instead of ES) or a mini lot

### Broker options

The engine has adapter stubs for:

- **NinjaTrader 8** — file: `live/executor.py`, class `NinjaTraderAdapter`
- **QuantConnect** — file: `live/executor.py`, class `QuantConnectAdapter`

Both adapters define the interface (connect, disconnect, submit order, check status) but need your broker credentials and API endpoint URLs to actually route orders. This is development work — contact the Apex Algo team or a developer to complete the integration.

---

## 9. Troubleshooting

### "python: command not found" or "python3: command not found"

**Mac:** Install Python from [python.org](https://www.python.org/downloads/) or use Homebrew:
```bash
brew install python@3.12
```

**Windows:** Download the installer from [python.org](https://www.python.org/downloads/). During installation, check the box that says **"Add Python to PATH"**.

**Linux (Ubuntu/Debian):**
```bash
sudo apt update && sudo apt install python3 python3-pip python3-venv -y
```

### "git: command not found"

**Mac:** `xcode-select --install` (or install Git from [git-scm.com](https://git-scm.com/))

**Windows:** Download from [git-scm.com](https://git-scm.com/download/win)

**Linux:** `sudo apt install git -y`

### "ModuleNotFoundError: No module named 'pandas'"

You forgot to activate the virtual environment. Run:
```bash
source venv/bin/activate    # Mac / Linux
venv\Scripts\activate       # Windows
```
Your prompt should change to show `(venv)` at the start.

### "No data returned" / "⚠ No data from yfinance"

This means Yahoo Finance couldn't deliver data. This happens occasionally when:
- Your internet connection is down
- Yahoo Finance is rate-limiting you (too many requests)
- The market symbol is misspelled

**The demo falls back to synthetic data automatically** — you'll see the message "Generating synthetic S&P 500 data". The rest of the demo still runs and shows you how the pipeline works.

**Fix:** Wait a few minutes and try again. Or switch to Alpha Vantage (free API key — see Step 5).

### "TensorFlow not available"

This means the Neural Network model can't load. This is **not a blocker** — the Random Forest model and rule-based signals still work fine. The Ensemble model falls back gracefully.

**Fix (optional):**
```bash
pip uninstall tensorflow -y
pip install tensorflow
```

### Tests fail with "FAILED" in red

First, try re-running the setup:
```bash
source venv/bin/activate
pip install -r requirements.txt
python -m pytest tests/test_imports.py -v
```

If tests still fail, check the error message. Common causes:
- **Wrong Python version:** Need 3.10+. Check with `python --version`
- **Out of disk space:** Free up space and retry
- **Permission errors:** Don't run as root/admin. The engine works in your home folder.

### "Permission denied" on setup.sh

```bash
chmod +x setup.sh
```
This gives the script permission to run. You only need to do this once.

### "externally-managed-environment" error on Linux

This is a Python safety feature on newer Linux versions. The `setup.sh` script handles this automatically by creating a virtual environment. If you're doing a manual install, always use `python3 -m venv venv` first.

---

## Quick Reference Card

```bash
# Activate the engine (do this every time you open a new terminal)
cd ~/Apex-Algo/engine
source venv/bin/activate

# Run the demo
python demo.py

# Run all tests
python -m pytest tests/ -v

# Edit configuration
nano config/settings.py     # or use any text editor

# Edit API keys
nano .env

# Paper trade
python paper_demo.py
```

---

**Need more help?** Open an issue on GitHub: https://github.com/Flowbase23/Apex-Algo/issues
