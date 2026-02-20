"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getTrades } from "@/lib/storage";

export function Header() {
  const [totalPNL, setTotalPNL] = useState(0);

  useEffect(() => {
    const trades = getTrades();
    const pnl = trades.reduce((acc, trade) => acc + trade.pnl, 0);
    setTotalPNL(pnl);
  }, []);

  const isProfitable = totalPNL >= 0;

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="ml-64 flex items-center justify-between px-8 py-6">
        <div>
          <h1 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Total PNL
          </h1>
          <p
            className={`text-4xl font-bold tracking-tight ${
              isProfitable ? "text-accent" : "text-secondary"
            }`}
          >
            ${totalPNL.toFixed(2)}
          </p>
        </div>

        <Link href="/log-trade">
          <Button size="lg" className="gap-2">
            <PlusCircle className="h-5 w-5" />
            New Trade
          </Button>
        </Link>
      </div>
    </header>
  );
}