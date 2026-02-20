"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getTrades } from "@/lib/storage";
import { KPIData } from "@/lib/types";
import { TrendingDown, TrendingUp, Zap } from "lucide-react";

export function KPICards() {
  const [kpi, setKpi] = useState<KPIData>({
    totalPNL: 0,
    winRate: 0,
    totalTrades: 0,
    avgRiskReward: 0,
    wins: 0,
    losses: 0,
    breakeven: 0,
  });

  useEffect(() => {
    const trades = getTrades();

    if (trades.length === 0) {
      setKpi({
        totalPNL: 0,
        winRate: 0,
        totalTrades: 0,
        avgRiskReward: 0,
        wins: 0,
        losses: 0,
        breakeven: 0,
      });
      return;
    }

    const totalPNL = trades.reduce((acc, trade) => acc + trade.pnl, 0);
    const wins = trades.filter((t) => t.pnl > 0).length;
    const losses = trades.filter((t) => t.pnl < 0).length;
    const breakeven = trades.filter((t) => t.pnl === 0).length;
    const winRate = (wins / trades.length) * 100;

    // Calculate avg R:R (Risk:Reward)
    // R:R = Average Win / Average Loss
    const avgWin = wins > 0 ? trades.filter((t) => t.pnl > 0).reduce((acc, t) => acc + t.pnl, 0) / wins : 0;
    const avgLoss = losses > 0 ? Math.abs(trades.filter((t) => t.pnl < 0).reduce((acc, t) => acc + t.pnl, 0)) / losses : 0;
    const avgRiskReward = avgLoss > 0 ? avgWin / avgLoss : 0;

    setKpi({
      totalPNL,
      winRate,
      totalTrades: trades.length,
      avgRiskReward,
      wins,
      losses,
      breakeven,
    });
  }, []);

  const cards = [
    {
      title: "Total PNL",
      value: `$${kpi.totalPNL.toFixed(2)}`,
      description: `${kpi.wins} wins, ${kpi.losses} losses`,
      icon: Zap,
      color: kpi.totalPNL >= 0 ? "text-accent" : "text-secondary",
    },
    {
      title: "Win Rate",
      value: `${kpi.winRate.toFixed(1)}%`,
      description: `Out of ${kpi.totalTrades} trades`,
      icon: TrendingUp,
      color: kpi.winRate >= 50 ? "text-accent" : "text-secondary",
    },
    {
      title: "Total Trades",
      value: kpi.totalTrades.toString(),
      description: `${kpi.breakeven} breakeven trades`,
      icon: Zap,
      color: "text-muted-foreground",
    },
    {
      title: "Avg R:R",
      value: kpi.avgRiskReward.toFixed(2),
      description: "Risk to Reward Ratio",
      icon: TrendingDown,
      color: kpi.avgRiskReward >= 1.5 ? "text-accent" : "text-secondary",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title} className="border-border/40 bg-card/40">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${card.color}`}>{card.value}</div>
              <p className="text-xs text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}