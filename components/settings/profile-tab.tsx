"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera } from "lucide-react"

export function ProfileTab() {
  return (
    <div className="flex flex-col gap-6">
      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-foreground">Profile Picture</CardTitle>
          <CardDescription className="text-muted-foreground">
            Update your profile picture and personal details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                  JD
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div>
              <Button variant="outline" className="border-border/60 text-foreground hover:bg-secondary">
                Upload new picture
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                JPG, GIF or PNG. 1MB max.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="text-foreground">Personal Information</CardTitle>
          <CardDescription className="text-muted-foreground">
            Update your personal details here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="firstName" className="text-foreground">First name</Label>
                <Input
                  id="firstName"
                  defaultValue="John"
                  className="bg-secondary/50 border-border/60 text-foreground"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="lastName" className="text-foreground">Last name</Label>
                <Input
                  id="lastName"
                  defaultValue="Doe"
                  className="bg-secondary/50 border-border/60 text-foreground"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                defaultValue="john@example.com"
                className="bg-secondary/50 border-border/60 text-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="bio" className="text-foreground">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell us about yourself..."
                className="bg-secondary/50 border-border/60 text-foreground placeholder:text-muted-foreground resize-none"
                rows={4}
              />
            </div>
            <div className="flex justify-end">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Save changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-destructive/50 bg-card/50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription className="text-muted-foreground">
            Permanently delete your account and all of your data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Delete account
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
