import { KPICards } from "@/components/kpi-cards";
import { RecentTrades } from "@/components/recent-trades";

export default function Dashboard() {
  return (
    <div className="space-y-8 px-8 py-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your trading performance
        </p>
      </div>

      <KPICards />

      <RecentTrades />
    </div>
  );
}