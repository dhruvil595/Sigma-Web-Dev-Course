import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const activities = [
  {
    id: 1,
    user: "Sarah Chen",
    initials: "SC",
    action: "Completed task",
    target: "Design System Update",
    status: "completed",
    time: "2 min ago",
  },
  {
    id: 2,
    user: "Marcus Johnson",
    initials: "MJ",
    action: "Created project",
    target: "Q4 Marketing Campaign",
    status: "active",
    time: "15 min ago",
  },
  {
    id: 3,
    user: "Emily Rodriguez",
    initials: "ER",
    action: "Commented on",
    target: "API Documentation",
    status: "pending",
    time: "1 hour ago",
  },
  {
    id: 4,
    user: "Alex Kim",
    initials: "AK",
    action: "Updated",
    target: "User Dashboard",
    status: "active",
    time: "2 hours ago",
  },
  {
    id: 5,
    user: "Jordan Lee",
    initials: "JL",
    action: "Merged PR",
    target: "Feature/auth-flow",
    status: "completed",
    time: "3 hours ago",
  },
]

const statusColors = {
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  active: "bg-primary/10 text-primary border-primary/20",
  pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
}

export function ActivityTable() {
  return (
    <Card className="border-border/60 bg-card/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border/40 hover:bg-transparent">
              <TableHead className="text-muted-foreground">User</TableHead>
              <TableHead className="text-muted-foreground">Action</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-right text-muted-foreground">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity) => (
              <TableRow key={activity.id} className="border-border/40">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {activity.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-foreground">{activity.user}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-muted-foreground">
                    {activity.action}{" "}
                    <span className="text-foreground">{activity.target}</span>
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={statusColors[activity.status as keyof typeof statusColors]}
                  >
                    {activity.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {activity.time}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
