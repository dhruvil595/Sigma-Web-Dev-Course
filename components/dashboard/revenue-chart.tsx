"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { month: "Jan", revenue: 4000, users: 2400 },
  { month: "Feb", revenue: 3000, users: 1398 },
  { month: "Mar", revenue: 5000, users: 9800 },
  { month: "Apr", revenue: 4780, users: 3908 },
  { month: "May", revenue: 5890, users: 4800 },
  { month: "Jun", revenue: 6390, users: 3800 },
  { month: "Jul", revenue: 7490, users: 4300 },
  { month: "Aug", revenue: 6000, users: 5200 },
  { month: "Sep", revenue: 8200, users: 6100 },
  { month: "Oct", revenue: 7800, users: 5900 },
  { month: "Nov", revenue: 9100, users: 6800 },
  { month: "Dec", revenue: 10200, users: 7200 },
]

export function RevenueChart() {
  return (
    <Card className="border-border/60 bg-card/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">Revenue Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.2 270)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.2 270)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.55 0.18 250)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.55 0.18 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 270)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: "oklch(0.25 0.02 270)" }}
              />
              <YAxis
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.16 0.015 270)",
                  border: "1px solid oklch(0.25 0.02 270)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
                labelStyle={{ color: "oklch(0.95 0 0)" }}
                itemStyle={{ color: "oklch(0.65 0 0)" }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="oklch(0.65 0.2 270)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
                name="Revenue"
              />
              <Area
                type="monotone"
                dataKey="users"
                stroke="oklch(0.55 0.18 250)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorUsers)"
                name="Users"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-accent" />
            <span className="text-sm text-muted-foreground">Users</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
