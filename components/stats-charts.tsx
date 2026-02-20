"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTrades } from "@/lib/storage";
import { Trade } from "@/lib/types";

interface DailyPnL {
  date: string;
  pnl: number;
}

interface ChartData {
  name: string;
  value: number;
}

export function StatsCharts() {
  const [dailyPnl, setDailyPnl] = useState<DailyPnL[]>([]);
  const [winLossData, setWinLossData] = useState<ChartData[]>([]);
  const [monthlyStats, setMonthlyStats] = useState<DailyPnL[]>([]);

  useEffect(() => {
    const trades = getTrades();

    // Calculate daily PNL
    const dailyMap = new Map<string, number>();
    trades.forEach((trade) => {
      const date = new Date(trade.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      const current = dailyMap.get(date) || 0;
      dailyMap.set(date, current + trade.pnl);
    });

    const sortedDaily = Array.from(dailyMap.entries())
      .sort((a, b) => {
        const dateA = new Date(a[0]);
        const dateB = new Date(b[0]);
        return dateA.getTime() - dateB.getTime();
      })
      .map(([date, pnl]) => ({ date, pnl }));

    setDailyPnl(sortedDaily);

    // Calculate win/loss
    const wins = trades.filter((t) => t.pnl > 0).length;
    const losses = trades.filter((t) => t.pnl < 0).length;
    setWinLossData([
      { name: "Wins", value: wins },
      { name: "Losses", value: losses },
    ]);

    // Calculate monthly PNL
    const monthlyMap = new Map<string, number>();
    trades.forEach((trade) => {
      const date = new Date(trade.createdAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const current = monthlyMap.get(monthKey) || 0;
      monthlyMap.set(monthKey, current + trade.pnl);
    });

    const sortedMonthly = Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, pnl]) => ({ date: month, pnl }));

    setMonthlyStats(sortedMonthly);
  }, []);

  const COLORS = ["#78c850", "#f85454"];

  return (
    <div className="ml-64 space-y-6 px-8 py-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Trading Statistics</h1>
        <p className="text-muted-foreground">
          Visualize your trading performance
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Daily PNL Chart */}
        <Card className="border-border/40 bg-card/40">
          <CardHeader>
            <CardTitle>Daily PNL</CardTitle>
            <CardDescription>PNL by trading day</CardDescription>
          </CardHeader>
          <CardContent>
            {dailyPnl.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                No data yet
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyPnl}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="date" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value) => `$${value.toFixed(2)}`}
                  />
                  <Bar
                    dataKey="pnl"
                    fill="#78c850"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Win/Loss Chart */}
        <Card className="border-border/40 bg-card/40">
          <CardHeader>
            <CardTitle>Win vs Loss</CardTitle>
            <CardDescription>Trade outcome distribution</CardDescription>
          </CardHeader>
          <CardContent>
            {winLossData[0].value + winLossData[1].value === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                No data yet
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={winLossData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {winLossData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "0.5rem",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Monthly PNL Chart */}
        <Card className="border-border/40 bg-card/40 lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Performance</CardTitle>
            <CardDescription>Cumulative monthly PNL</CardDescription>
          </CardHeader>
          <CardContent>
            {monthlyStats.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                No data yet
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="date" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value) => `$${value.toFixed(2)}`}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="pnl"
                    stroke="#78c850"
                    strokeWidth={2}
                    dot={{ fill: "#78c850", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}