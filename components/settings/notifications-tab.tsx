"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

const emailNotifications = [
  {
    id: "marketing",
    label: "Marketing emails",
    description: "Receive emails about new products, features, and more.",
    defaultChecked: false,
  },
  {
    id: "social",
    label: "Social notifications",
    description: "Receive notifications when someone mentions you or comments on your work.",
    defaultChecked: true,
  },
  {
    id: "security",
    label: "Security alerts",
    description: "Receive alerts about your account security.",
    defaultChecked: true,
  },
]

const pushNotifications = [
  {
    id: "push-everything",
    label: "Push everything",
    description: "Receive push notifications for all activity.",
    defaultChecked: false,
  },
  {
    id: "push-mentions",
    label: "Direct mentions only",
    description: "Only receive push notifications when someone mentions you.",
    defaultChecked: true,
  },
  {
    id: "push-nothing",
    label: "Nothing",
    description: "Don't receive any push notifications.",
    defaultChecked: false,
  },
]

const activityNotifications = [
  {
    id: "comments",
    label: "Comments",
    description: "Notify when someone comments on your projects.",
    defaultChecked: true,
  },
  {
    id: "tasks",
    label: "Task assignments",
    description: "Notify when a task is assigned to you.",
    defaultChecked: true,
  },
  {
    id: "updates",
    label: "Project updates",
    description: "Notify when there are updates to projects you follow.",
    defaultChecked: false,
  },
  {
    id: "deadlines",
    label: "Deadline reminders",
    description: "Remind you about upcoming deadlines.",
    defaultChecked: true,
  },
]

export function NotificationsTab() {
  return (
    <div className="flex flex-col gap-6">
      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-foreground">Email Notifications</CardTitle>
          <CardDescription className="text-muted-foreground">
            Choose what emails you want to receive.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {emailNotifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/30 p-4"
              >
                <div className="flex-1">
                  <Label htmlFor={notification.id} className="text-foreground font-medium cursor-pointer">
                    {notification.label}
                  </Label>
                  <p className="text-sm text-muted-foreground">{notification.description}</p>
                </div>
                <Switch
                  id={notification.id}
                  defaultChecked={notification.defaultChecked}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-foreground">Push Notifications</CardTitle>
          <CardDescription className="text-muted-foreground">
            Configure your push notification preferences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {pushNotifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/30 p-4"
              >
                <div className="flex-1">
                  <Label htmlFor={notification.id} className="text-foreground font-medium cursor-pointer">
                    {notification.label}
                  </Label>
                  <p className="text-sm text-muted-foreground">{notification.description}</p>
                </div>
                <Switch
                  id={notification.id}
                  defaultChecked={notification.defaultChecked}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-foreground">Activity Notifications</CardTitle>
          <CardDescription className="text-muted-foreground">
            Get notified about activity on your projects.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {activityNotifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/30 p-4"
              >
                <div className="flex-1">
                  <Label htmlFor={notification.id} className="text-foreground font-medium cursor-pointer">
                    {notification.label}
                  </Label>
                  <p className="text-sm text-muted-foreground">{notification.description}</p>
                </div>
                <Switch
                  id={notification.id}
                  defaultChecked={notification.defaultChecked}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Save preferences
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
