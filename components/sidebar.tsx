"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  TrendingUp,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  {
    href: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/log-trade",
    label: "Log Trade",
    icon: PlusCircle,
  },
  {
    href: "/history",
    label: "History",
    icon: TrendingUp,
  },
  {
    href: "/stats",
    label: "Stats",
    icon: BarChart3,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex items-center gap-2 border-b border-border px-6 py-6">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-accent">
            <Zap className="h-5 w-5 text-black" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-accent">
              TradeLog
            </span>
            <span className="text-xs text-muted-foreground">Hub</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 px-3 py-6">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-accent text-black"
                    : "text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-border px-3 py-6">
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
            <LogOut className="h-5 w-5" />
            <span>Exit</span>
          </button>
        </div>
      </div>
    </aside>
  );
}