"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CreditCard, Download, Check } from "lucide-react"

const invoices = [
  { id: "INV-001", date: "Mar 1, 2024", amount: "$29.00", status: "Paid" },
  { id: "INV-002", date: "Feb 1, 2024", amount: "$29.00", status: "Paid" },
  { id: "INV-003", date: "Jan 1, 2024", amount: "$29.00", status: "Paid" },
  { id: "INV-004", date: "Dec 1, 2023", amount: "$29.00", status: "Paid" },
]

export function BillingTab() {
  return (
    <div className="flex flex-col gap-6">
      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground">Current Plan</CardTitle>
              <CardDescription className="text-muted-foreground">
                You are currently on the Pro plan.
              </CardDescription>
            </div>
            <Badge className="bg-primary/10 text-primary border-primary/20">Pro</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/30 p-4">
              <div>
                <p className="font-semibold text-foreground">$29 / month</p>
                <p className="text-sm text-muted-foreground">Billed monthly</p>
              </div>
              <Button variant="outline" className="border-border/60 text-foreground hover:bg-secondary">
                Change plan
              </Button>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-foreground">Storage used</p>
                <p className="text-sm text-muted-foreground">32 GB / 50 GB</p>
              </div>
              <Progress value={64} className="h-2 bg-secondary" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-foreground">Team members</p>
                <p className="text-sm text-muted-foreground">18 / 25</p>
              </div>
              <Progress value={72} className="h-2 bg-secondary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-foreground">Payment Method</CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage your payment methods.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/30 p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Visa ending in 4242</p>
                <p className="text-sm text-muted-foreground">Expires 12/2025</p>
              </div>
            </div>
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              Edit
            </Button>
          </div>
          <Button variant="outline" className="mt-4 border-border/60 text-foreground hover:bg-secondary">
            Add payment method
          </Button>
        </CardContent>
      </Card>

      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-foreground">Billing History</CardTitle>
          <CardDescription className="text-muted-foreground">
            Download your past invoices.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col">
            {invoices.map((invoice, index) => (
              <div
                key={invoice.id}
                className={`flex items-center justify-between py-4 ${
                  index !== invoices.length - 1 ? "border-b border-border/40" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10">
                    <Check className="h-4 w-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{invoice.id}</p>
                    <p className="text-sm text-muted-foreground">{invoice.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-foreground">{invoice.amount}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
