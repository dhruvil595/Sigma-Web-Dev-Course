"use client"

import { useState } from "react"
import { Plus, MoreHorizontal, Mail, Search, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Empty } from "@/components/ui/empty"
import { Field, FieldLabel } from "@/components/ui/field"

type Role = "Admin" | "Editor" | "Viewer"
type Status = "Active" | "Pending"

interface TeamMember {
  id: string
  name: string
  email: string
  role: Role
  status: Status
  joinedDate: string
  avatar: string
}

const initialMembers: TeamMember[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "Active",
    joinedDate: "Jan 15, 2024",
    avatar: "JD",
  },
  {
    id: "2",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    role: "Editor",
    status: "Active",
    joinedDate: "Feb 3, 2024",
    avatar: "SW",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    role: "Viewer",
    status: "Active",
    joinedDate: "Feb 20, 2024",
    avatar: "MJ",
  },
  {
    id: "4",
    name: "Emily Chen",
    email: "emily@example.com",
    role: "Editor",
    status: "Pending",
    joinedDate: "Mar 10, 2024",
    avatar: "EC",
  },
  {
    id: "5",
    name: "Alex Rivera",
    email: "alex@example.com",
    role: "Viewer",
    status: "Pending",
    joinedDate: "Mar 15, 2024",
    avatar: "AR",
  },
]

const roleColors: Record<Role, string> = {
  Admin: "bg-primary/20 text-primary border-primary/30",
  Editor: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  Viewer: "bg-muted text-muted-foreground border-border",
}

const statusColors: Record<Status, string> = {
  Active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
}

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(initialMembers)
  const [searchQuery, setSearchQuery] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState<Role>("Viewer")
  const [isInviteOpen, setIsInviteOpen] = useState(false)
  const [showEmptyState, setShowEmptyState] = useState(false)

  const filteredMembers = members.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleInvite = () => {
    if (!inviteEmail) return

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: inviteEmail.split("@")[0],
      email: inviteEmail,
      role: inviteRole,
      status: "Pending",
      joinedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      avatar: inviteEmail.substring(0, 2).toUpperCase(),
    }

    setMembers([...members, newMember])
    setInviteEmail("")
    setInviteRole("Viewer")
    setIsInviteOpen(false)
    setShowEmptyState(false)
  }

  const handleRemoveMember = (id: string) => {
    const updated = members.filter((m) => m.id !== id)
    setMembers(updated)
    if (updated.length === 0) {
      setShowEmptyState(true)
    }
  }

  const handleRoleChange = (id: string, newRole: Role) => {
    setMembers(
      members.map((m) => (m.id === id ? { ...m, role: newRole } : m))
    )
  }

  const displayMembers = showEmptyState ? [] : filteredMembers

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Team</h1>
          <p className="text-muted-foreground">
            Manage your team members and their permissions.
          </p>
        </div>
        <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Invite team member</DialogTitle>
              <DialogDescription>
                Send an invitation to join your team. They will receive an email
                with instructions.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 py-4">
              <Field>
                <FieldLabel>Email address</FieldLabel>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="colleague@company.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </Field>
              <Field>
                <FieldLabel>Role</FieldLabel>
                <Select
                  value={inviteRole}
                  onValueChange={(value) => setInviteRole(value as Role)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Admin">
                      <div className="flex flex-col items-start">
                        <span>Admin</span>
                        <span className="text-xs text-muted-foreground">
                          Full access to all resources
                        </span>
                      </div>
                    </SelectItem>
                    <SelectItem value="Editor">
                      <div className="flex flex-col items-start">
                        <span>Editor</span>
                        <span className="text-xs text-muted-foreground">
                          Can edit but not delete
                        </span>
                      </div>
                    </SelectItem>
                    <SelectItem value="Viewer">
                      <div className="flex flex-col items-start">
                        <span>Viewer</span>
                        <span className="text-xs text-muted-foreground">
                          Read-only access
                        </span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsInviteOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleInvite} disabled={!inviteEmail}>
                Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Stats */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <span>
            <span className="font-medium text-foreground">{members.length}</span>{" "}
            total members
          </span>
          <span>
            <span className="font-medium text-foreground">
              {members.filter((m) => m.status === "Active").length}
            </span>{" "}
            active
          </span>
          <span>
            <span className="font-medium text-foreground">
              {members.filter((m) => m.status === "Pending").length}
            </span>{" "}
            pending
          </span>
        </div>
      </div>

      {/* Team Members Table or Empty State */}
      {displayMembers.length === 0 ? (
        <Card className="border-border/60 bg-card">
          <CardContent className="py-16">
            <Empty
              icon={Users}
              title="No team members"
              description="Get started by inviting your first team member."
            >
              <Button
                className="mt-4 gap-2"
                onClick={() => setIsInviteOpen(true)}
              >
                <Plus className="h-4 w-4" />
                Invite Member
              </Button>
            </Empty>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-border/60 bg-card">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Member</TableHead>
                  <TableHead className="text-muted-foreground">Role</TableHead>
                  <TableHead className="text-muted-foreground">Status</TableHead>
                  <TableHead className="hidden text-muted-foreground md:table-cell">
                    Joined
                  </TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayMembers.map((member) => (
                  <TableRow
                    key={member.id}
                    className="border-border/60 hover:bg-muted/30"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium text-foreground">
                            {member.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {member.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={roleColors[member.role]}
                      >
                        {member.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={statusColors[member.status]}
                      >
                        {member.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      {member.joinedDate}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem
                            onClick={() => handleRoleChange(member.id, "Admin")}
                            disabled={member.role === "Admin"}
                          >
                            Set as Admin
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleRoleChange(member.id, "Editor")}
                            disabled={member.role === "Editor"}
                          >
                            Set as Editor
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleRoleChange(member.id, "Viewer")}
                            disabled={member.role === "Viewer"}
                          >
                            Set as Viewer
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => handleRemoveMember(member.id)}
                          >
                            Remove member
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
