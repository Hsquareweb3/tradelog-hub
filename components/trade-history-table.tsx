"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { deleteTrade, getTrades } from "@/lib/storage";
import { Trade } from "@/lib/types";

type SortKey = "date" | "pair" | "pnl" | "side";
type SortDirection = "asc" | "desc";

export function TradeHistoryTable() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [filteredTrades, setFilteredTrades] = useState<Trade[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  useEffect(() => {
    const allTrades = getTrades();
    setTrades(allTrades);
  }, []);

  useEffect(() => {
    let filtered = trades.filter((trade) =>
      trade.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.reason.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort
    filtered.sort((a, b) => {
      let aVal: number | string;
      let bVal: number | string;

      if (sortKey === "date") {
        aVal = new Date(a.createdAt).getTime();
        bVal = new Date(b.createdAt).getTime();
      } else if (sortKey === "pair") {
        aVal = a.pair;
        bVal = b.pair;
      } else if (sortKey === "side") {
        aVal = a.side;
        bVal = b.side;
      } else if (sortKey === "pnl") {
        aVal = a.pnl;
        bVal = b.pnl;
      } else {
        aVal = a.pair;
        bVal = b.pair;
      }

      if (typeof aVal === "string") {
        return sortDirection === "asc"
          ? aVal.localeCompare(bVal as string)
          : (bVal as string).localeCompare(aVal);
      }

      return sortDirection === "asc" ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });

    setFilteredTrades(filtered);
  }, [trades, searchTerm, sortKey, sortDirection]);

  const handleDelete = (id: string) => {
    deleteTrade(id);
    setTrades(trades.filter((t) => t.id !== id));
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("desc");
    }
  };

  return (
    <div className="ml-64 space-y-6 px-8 py-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Trade History</h1>
        <p className="text-muted-foreground">
          View and manage all your logged trades
        </p>
      </div>

      <Card className="border-border/40 bg-card/40">
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>All Trades</CardTitle>
              <CardDescription>
                {filteredTrades.length} trade{filteredTrades.length !== 1 ? "s" : ""}
              </CardDescription>
            </div>
            <Input
              placeholder="Search by pair or strategy..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          {filteredTrades.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              {trades.length === 0
                ? "No trades logged yet."
                : "No trades match your search."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead
                      className="cursor-pointer hover:text-foreground"
                      onClick={() => handleSort("date")}
                    >
                      Date {sortKey === "date" && (sortDirection === "asc" ? "↑" : "↓")}
                    </TableHead>
                    <TableHead
                      className="cursor-pointer hover:text-foreground"
                      onClick={() => handleSort("pair")}
                    >
                      Pair {sortKey === "pair" && (sortDirection === "asc" ? "↑" : "↓")}
                    </TableHead>
                    <TableHead
                      className="cursor-pointer hover:text-foreground"
                      onClick={() => handleSort("side")}
                    >
                      Side {sortKey === "side" && (sortDirection === "asc" ? "↑" : "↓")}
                    </TableHead>
                    <TableHead>Entry</TableHead>
                    <TableHead>Exit</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead
                      className="cursor-pointer hover:text-foreground text-right"
                      onClick={() => handleSort("pnl")}
                    >
                      PNL {sortKey === "pnl" && (sortDirection === "asc" ? "↑" : "↓")}
                    </TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTrades.map((trade) => (
                    <TableRow key={trade.id}>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(trade.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="font-semibold">{trade.pair}</TableCell>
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
                      <TableCell>${trade.size.toFixed(2)}</TableCell>
                      <TableCell
                        className={`font-semibold ${
                          trade.pnl >= 0 ? "text-accent" : "text-secondary"
                        }`}
                      >
                        ${trade.pnl.toFixed(2)}
                      </TableCell>
                      <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                        {trade.reason}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(trade.id)}
                          className="hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}