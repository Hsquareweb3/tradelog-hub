# TradeLog Hub

A professional-grade crypto trade journal and performance dashboard for traders.

## Features

- **Dashboard**: Real-time PNL overview with key performance indicators (KPIs)
- **Trade Logging**: Clean form to record trade details with automatic PNL calculation
- **Trade History**: Sortable, searchable table of all trades with filtering
- **Analytics**: Beautiful charts showing daily/monthly PNL, win/loss distribution
- **Persistent Storage**: All data saved to browser localStorage
- **Professional Design**: Dark mode with neon green/red accents for crypto trading aesthetic
- **Responsive**: Fully responsive across desktop, tablet, and mobile

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality React components
- **Recharts** - Data visualization
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Lucide Icons** - Beautiful icons

## Key Pages

- `/` - Dashboard with KPIs and recent trades
- `/log-trade` - Trade entry form with PNL preview
- `/history` - Complete trade history with sorting/filtering
- `/stats` - Performance charts and analytics

## Dark Theme

Neon green (#78c850) for wins/profits, neon red (#f85454) for losses. Professional dark background with subtle borders and smooth interactions.

## Data Management

All trades are persisted in browser localStorage under the `tradelog_trades` key. Export/import features can be added for backup and sharing.

## Getting Started

Install dependencies:
```bash
npm install
```

Run development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
npm start
```