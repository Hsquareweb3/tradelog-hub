export interface Trade {
  id: string;
  pair: string;
  side: "long" | "short";
  entryPrice: number;
  exitPrice: number;
  size: number;
  fees: number;
  reason: string;
  pnl: number;
  pnlPercent: number;
  createdAt: string;
}

export interface KPIData {
  totalPNL: number;
  winRate: number;
  totalTrades: number;
  avgRiskReward: number;
  wins: number;
  losses: number;
  breakeven: number;
}