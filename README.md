# QuentrexKillzone OS v7.0
## Institutional-grade ICT/SMC crypto scalping dashboard for Myanmar traders (Peeps Edition)

**Strategy: Quentrex v1.3.1 | Stack: Next.js 15 + TypeScript + Tailwind CSS**

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env file (no keys required for basic use)
cp .env.local.example .env.local

# 3. Run development server
npm run dev
# → Open http://localhost:3000

# 4. Build for production
npm run build && npm start
```

---

## 📦 Features

| Tab | Features |
|-----|---------|
| 📊 Dashboard | Live prices (Binance WS + MEXC REST), TradingView chart, Risk calculator, DT-PRO gate checker, SMT metrics |
| 🤖 Agent | ICT/SMC signal generator, 6-Line Quentrex format, **one-click "Copy to OpenClaw" button** |
| 📓 Journal | Trade logging, R-multiple tracking, mistake tagging, CSV export |
| 🔬 Backtester | Strategy simulation + **real Python CCXT code generator** to run on your VPS |
| 📐 Pine Gen | Pine Script v5 generator with KZ boxes, OBs, FVGs, MSS arrows, VWAP, liquidity levels |
| 🎓 Peeps Learn | Full ICT/SMC lessons in Burmese + English (killzones → DT-PRO gate system) |
| 🌌 Orion | OrionTerminal screener iframe |
| 🔥 Liq Map | Coinglass liquidation heatmap + OI + Long/Short ratio iframes |

---

## ⚡ Price Data Sources

- **Primary**: Binance WebSocket `wss://stream.binance.com:9443` (real-time, no key)
- **Backup**: Binance REST `api.binance.com/api/v3/ticker/24hr` (15s poll)
- **MEXC**: `api.mexc.com/api/v3/ticker/24hr?symbol=SOL_USDT` (SOL fallback)

---

## 🗂 Project Structure

```
app/
  page.tsx          ← Main app (all tabs in one page)
  layout.tsx        ← Root layout + fonts
  globals.css       ← Design system + animations
components/
  layout/           ← Header, TabBar
  dashboard/        ← PriceCards, MetricsRow, TradingViewWidget, RiskCalculator, DTPROGate, WhaleBanner
  agent/            ← AgentChat (6-line signal + OpenClaw copy)
  journal/          ← JournalView (table + add form + CSV export)
  backtester/       ← BacktesterView (simulation + CCXT code gen)
  quant/            ← QuantBuilder (Pine Script v5 generator)
  education/        ← EducationView (Burmese + English lessons)
hooks/
  useKillzoneClock  ← MMT time + active KZ detection
  useLivePrices     ← Binance WS + REST + MEXC
  useJournal        ← localStorage trade log
lib/
  killzones.ts      ← KZ time constants + helpers
  strategy.ts       ← Quentrex v1.3.1 rules + signal builder
  pineScriptGen.ts  ← Pine Script v5 code generation
  backtestSim.ts    ← Simulation + CCXT Python code generation
types/index.ts      ← All TypeScript types
```

---

## 🌍 Deployment

### Vercel (recommended, free)
```bash
npx vercel --prod
# or connect GitHub at vercel.com/new
```

### Self-hosted
```bash
npm run build
pm2 start npm --name quentrex -- start
```

---

## ⚠ Safety Notice

> **ဤ Dashboard သည် Education နှင့် Analysis အတွက်သာဖြစ်ပါသည်။**
> Real trades must go through your secure OpenClaw bot on a private VPS.
> Paper trade for at least 30 days before using real capital.
> Risk maximum 0.75% per trade. Balance < $100 = hard pause.

---

*QuentrexKillzone OS v7.0 — Built for Peeps. Protect the account first.*
