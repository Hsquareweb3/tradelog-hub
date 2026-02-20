import { Trade } from "./types";

const TRADES_KEY = "tradelog_trades";

export function getTrades(): Trade[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(TRADES_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveTrade(trade: Trade): void {
  const trades = getTrades();
  const index = trades.findIndex((t) => t.id === trade.id);

  if (index !== -1) {
    trades[index] = trade;
  } else {
    trades.push(trade);
  }

  localStorage.setItem(TRADES_KEY, JSON.stringify(trades));
}

export function deleteTrade(id: string): void {
  const trades = getTrades();
  const filtered = trades.filter((t) => t.id !== id);
  localStorage.setItem(TRADES_KEY, JSON.stringify(filtered));
}

export function calculatePNL(
  side: "long" | "short",
  entryPrice: number,
  exitPrice: number,
  size: number,
  fees: number
): { pnl: number; pnlPercent: number } {
  let pnl: number;

  if (side === "long") {
    const priceChange = exitPrice - entryPrice;
    const priceChangePercent = priceChange / entryPrice;
    pnl = priceChangePercent * size - fees;
  } else {
    const priceChange = entryPrice - exitPrice;
    const priceChangePercent = priceChange / entryPrice;
    pnl = priceChangePercent * size - fees;
  }

  const pnlPercent = (pnl / size) * 100;

  return { pnl: Math.round(pnl * 100) / 100, pnlPercent };
}