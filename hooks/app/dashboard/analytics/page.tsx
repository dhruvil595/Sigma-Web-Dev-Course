"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Eye,
  MousePointerClick,
  ArrowUpRight,
  Download,
  Calendar,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const dateRanges = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "12m", label: "Last 12 months" },
]

const analyticsStats = [
  {
    name: "Page Views",
    value: "284,532",
    change: "+24.3%",
    trend: "up",
    icon: Eye,
    description: "vs previous period",
  },
  {
    name: "Unique Visitors",
    value: "45,289",
    change: "+18.7%",
    trend: "up",
    icon: Users,
    description: "vs previous period",
  },
  {
    name: "Click Rate",
    value: "4.28%",
    change: "+2.1%",
    trend: "up",
    icon: MousePointerClick,
    description: "vs previous period",
  },
  {
    name: "Revenue",
    value: "$128,430",
    change: "-5.2%",
    trend: "down",
    icon: DollarSign,
    description: "vs previous period",
  },
]

const trafficData = [
  { name: "Jan", views: 4000, visitors: 2400, bounceRate: 24 },
  { name: "Feb", views: 3000, visitors: 1398, bounceRate: 32 },
  { name: "Mar", views: 5000, visitors: 3800, bounceRate: 21 },
  { name: "Apr", views: 2780, visitors: 1908, bounceRate: 28 },
  { name: "May", views: 1890, visitors: 1200, bounceRate: 35 },
  { name: "Jun", views: 2390, visitors: 1800, bounceRate: 29 },
  { name: "Jul", views: 3490, visitors: 2300, bounceRate: 25 },
  { name: "Aug", views: 4200, visitors: 2900, bounceRate: 22 },
  { name: "Sep", views: 5100, visitors: 3500, bounceRate: 19 },
  { name: "Oct", views: 4800, visitors: 3200, bounceRate: 21 },
  { name: "Nov", views: 5500, visitors: 3800, bounceRate: 18 },
  { name: "Dec", views: 6200, visitors: 4100, bounceRate: 16 },
]

const revenueByChannelData = [
  { name: "Direct", value: 45000, color: "var(--chart-1)" },
  { name: "Organic Search", value: 32000, color: "var(--chart-2)" },
  { name: "Paid Search", value: 28000, color: "var(--chart-3)" },
  { name: "Social", value: 18000, color: "var(--chart-4)" },
  { name: "Referral", value: 12000, color: "var(--chart-5)" },
]

const conversionData = [
  { name: "Mon", rate: 3.2 },
  { name: "Tue", rate: 3.8 },
  { name: "Wed", rate: 4.1 },
  { name: "Thu", rate: 3.9 },
  { name: "Fri", rate: 4.5 },
  { name: "Sat", rate: 5.2 },
  { name: "Sun", rate: 4.8 },
]

const topPagesData = [
  { page: "/dashboard", views: 12453, change: "+12%" },
  { page: "/pricing", views: 8932, change: "+8%" },
  { page: "/features", views: 7621, change: "+15%" },
  { page: "/blog/getting-started", views: 5432, change: "-3%" },
  { page: "/about", views: 4321, change: "+5%" },
]

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("30d")

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Track your website performance and user behavior.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[160px] bg-card border-border/60">
              <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {dateRanges.map((range) => (
                <SelectItem key={range.value} value={range.value}>
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="border-border/60">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsStats.map((stat) => (
          <Card key={stat.name} className="border-border/60 bg-card/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div
                  className={cn(
                    "flex items-center gap-1 text-xs font-medium",
                    stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                  )}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Traffic Overview Chart */}
      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Traffic Overview</CardTitle>
          <CardDescription>Page views and unique visitors over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    color: "var(--foreground)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorViews)"
                  name="Page Views"
                />
                <Area
                  type="monotone"
                  dataKey="visitors"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorVisitors)"
                  name="Visitors"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Two Column Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Revenue by Channel */}
        <Card className="border-border/60 bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">Revenue by Channel</CardTitle>
            <CardDescription>Distribution of revenue sources</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-6 lg:flex-row">
              <div className="h-[200px] w-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={revenueByChannelData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {revenueByChannelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        color: "var(--foreground)",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3">
                {revenueByChannelData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-foreground">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      ${item.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conversion Rate */}
        <Card className="border-border/60 bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">Conversion Rate</CardTitle>
            <CardDescription>Daily conversion rate trend</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--foreground)",
                    }}
                    formatter={(value: number) => [`${value}%`, "Conversion Rate"]}
                  />
                  <Bar
                    dataKey="rate"
                    fill="var(--chart-1)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bounce Rate & Top Pages */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Bounce Rate Trend */}
        <Card className="border-border/60 bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">Bounce Rate Trend</CardTitle>
            <CardDescription>Monthly bounce rate percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--foreground)",
                    }}
                    formatter={(value: number) => [`${value}%`, "Bounce Rate"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="bounceRate"
                    stroke="var(--chart-3)"
                    strokeWidth={2}
                    dot={{ fill: "var(--chart-3)", strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, fill: "var(--chart-3)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Top Pages */}
        <Card className="border-border/60 bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">Top Pages</CardTitle>
            <CardDescription>Most visited pages this period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPagesData.map((page, index) => (
                <div
                  key={page.page}
                  className="flex items-center justify-between rounded-lg bg-secondary/30 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-xs font-medium text-primary">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-foreground">{page.page}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {page.views.toLocaleString()} views
                    </span>
                    <span
                      className={cn(
                        "flex items-center gap-1 text-xs font-medium",
                        page.change.startsWith("+") ? "text-emerald-500" : "text-red-500"
                      )}
                    >
                      <ArrowUpRight
                        className={cn(
                          "h-3 w-3",
                          !page.change.startsWith("+") && "rotate-180"
                        )}
                      />
                      {page.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
