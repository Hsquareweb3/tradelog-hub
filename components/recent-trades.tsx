"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getTrades } from "@/lib/storage";
import { Trade } from "@/lib/types";

export function RecentTrades() {
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    const allTrades = getTrades();
    const recent = allTrades.slice(-5).reverse();
    setTrades(recent);
  }, []);

  return (
    <Card className="border-border/40 bg-card/40">
      <CardHeader>
        <CardTitle>Recent Trades</CardTitle>
        <CardDescription>Your 5 most recent trades</CardDescription>
      </CardHeader>
      <CardContent>
        {trades.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">
            No trades yet. Start logging your first trade!
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pair</TableHead>
                <TableHead>Side</TableHead>
                <TableHead>Entry</TableHead>
                <TableHead>Exit</TableHead>
                <TableHead className="text-right">PNL</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trades.map((trade) => (
                <TableRow key={trade.id}>
                  <TableCell className="font-medium">{trade.pair}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                        trade.side === "long"
                          ? "bg-accent/20 text-accent"
                          : "bg-secondary/20 text-secondary"
                      }`}
                    >
                      {trade.side.toUpperCase()}
                    </span>
                  </TableCell>
                  <TableCell>${trade.entryPrice.toFixed(2)}</TableCell>
                  <TableCell>${trade.exitPrice.toFixed(2)}</TableCell>
                  <TableCell
                    className={`text-right font-semibold ${
                      trade.pnl >= 0 ? "text-accent" : "text-secondary"
                    }`}
                  >
                    ${trade.pnl.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}