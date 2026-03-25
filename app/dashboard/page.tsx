import { StatsCards } from "@/components/dashboard/stats-cards"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { ActivityTable } from "@/components/dashboard/activity-table"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, John. Here's what's happening today.</p>
      </div>
      
      <StatsCards />
      
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RevenueChart />
        <ActivityTable />
      </div>
    </div>
  )
}
