"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  GripVertical,
  Calendar,
  MessageSquare,
  Paperclip,
  LayoutGrid,
  List,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Empty } from "@/components/ui/empty"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

type Priority = "High" | "Medium" | "Low"
type ColumnId = "planning" | "in-progress" | "review" | "completed"

interface TeamMember {
  id: string
  name: string
  initials: string
}

interface Project {
  id: string
  name: string
  priority: Priority
  dueDate: string
  progress: number
  members: TeamMember[]
  comments: number
  attachments: number
  columnId: ColumnId
}

interface Column {
  id: ColumnId
  title: string
  color: string
}

const columns: Column[] = [
  { id: "planning", title: "Planning", color: "bg-blue-500" },
  { id: "in-progress", title: "In Progress", color: "bg-yellow-500" },
  { id: "review", title: "Review", color: "bg-purple-500" },
  { id: "completed", title: "Completed", color: "bg-green-500" },
]

const mockMembers: TeamMember[] = [
  { id: "1", name: "Alice Johnson", initials: "AJ" },
  { id: "2", name: "Bob Smith", initials: "BS" },
  { id: "3", name: "Carol Williams", initials: "CW" },
  { id: "4", name: "David Brown", initials: "DB" },
  { id: "5", name: "Emma Davis", initials: "ED" },
]

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    priority: "High",
    dueDate: "Mar 28",
    progress: 75,
    members: mockMembers.slice(0, 3),
    comments: 12,
    attachments: 5,
    columnId: "in-progress",
  },
  {
    id: "2",
    name: "Mobile App MVP",
    priority: "High",
    dueDate: "Apr 5",
    progress: 45,
    members: mockMembers.slice(1, 4),
    comments: 8,
    attachments: 3,
    columnId: "in-progress",
  },
  {
    id: "3",
    name: "API Documentation",
    priority: "Medium",
    dueDate: "Mar 30",
    progress: 20,
    members: mockMembers.slice(0, 2),
    comments: 4,
    attachments: 2,
    columnId: "planning",
  },
  {
    id: "4",
    name: "User Research",
    priority: "Low",
    dueDate: "Apr 10",
    progress: 10,
    members: [mockMembers[0]],
    comments: 2,
    attachments: 1,
    columnId: "planning",
  },
  {
    id: "5",
    name: "Database Migration",
    priority: "High",
    dueDate: "Mar 25",
    progress: 90,
    members: mockMembers.slice(2, 5),
    comments: 15,
    attachments: 7,
    columnId: "review",
  },
  {
    id: "6",
    name: "Payment Integration",
    priority: "Medium",
    dueDate: "Apr 2",
    progress: 60,
    members: mockMembers.slice(0, 2),
    comments: 6,
    attachments: 4,
    columnId: "review",
  },
  {
    id: "7",
    name: "Landing Page",
    priority: "Low",
    dueDate: "Mar 20",
    progress: 100,
    members: mockMembers.slice(1, 3),
    comments: 18,
    attachments: 9,
    columnId: "completed",
  },
  {
    id: "8",
    name: "Analytics Dashboard",
    priority: "Medium",
    dueDate: "Mar 22",
    progress: 100,
    members: mockMembers.slice(0, 4),
    comments: 22,
    attachments: 11,
    columnId: "completed",
  },
]

const priorityColors: Record<Priority, string> = {
  High: "bg-red-500/10 text-red-400 border-red-500/20",
  Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Low: "bg-green-500/10 text-green-400 border-green-500/20",
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"board" | "list">("board")
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    priority: "Medium" as Priority,
    dueDate: "",
    members: [] as string[],
    columnId: "planning" as ColumnId,
  })

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getProjectsByColumn = (columnId: ColumnId) =>
    filteredProjects.filter((p) => p.columnId === columnId)

  const handleCreateProject = () => {
    if (newProject.name.trim()) {
      const project: Project = {
        id: (projects.length + 1).toString(),
        name: newProject.name,
        priority: newProject.priority,
        dueDate: newProject.dueDate || "TBD",
        progress: 0,
        members: mockMembers.filter((m) => newProject.members.includes(m.id)),
        comments: 0,
        attachments: 0,
        columnId: newProject.columnId,
      }
      setProjects([...projects, project])
      setNewProject({
        name: "",
        description: "",
        priority: "Medium",
        dueDate: "",
        members: [],
        columnId: "planning",
      })
      setIsSheetOpen(false)
    }
  }

  const toggleMember = (memberId: string) => {
    setNewProject((prev) => ({
      ...prev,
      members: prev.members.includes(memberId)
        ? prev.members.filter((id) => id !== memberId)
        : [...prev.members, memberId],
    }))
  }

  const handleAddToColumn = (columnId: ColumnId) => {
    setNewProject((prev) => ({ ...prev, columnId }))
    setIsSheetOpen(true)
  }

  if (projects.length === 0) {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Projects</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage and track your team projects
            </p>
          </div>
        </div>
        <Empty
          icon={<LayoutGrid className="h-12 w-12" />}
          title="No projects yet"
          description="Create your first project to get started with your Kanban board"
          action={
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  Create First Project
                </Button>
              </SheetTrigger>
            </Sheet>
          }
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and track your team projects
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* View Toggle */}
          <ToggleGroup
            type="single"
            value={viewMode}
            onValueChange={(value) => value && setViewMode(value as "board" | "list")}
            className="hidden sm:flex"
          >
            <ToggleGroupItem value="board" aria-label="Board view" className="px-3">
              <LayoutGrid className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="List view" className="px-3">
              <List className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>

          {/* New Project Button */}
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New Project</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md">
              <SheetHeader>
                <SheetTitle>New Project</SheetTitle>
                <SheetDescription>
                  Create a new project and assign it to your team
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-5">
                <Field>
                  <FieldLabel>Project Name</FieldLabel>
                  <Input
                    placeholder="Enter project name"
                    value={newProject.name}
                    onChange={(e) =>
                      setNewProject({ ...newProject, name: e.target.value })
                    }
                  />
                </Field>

                <Field>
                  <FieldLabel>Description</FieldLabel>
                  <Textarea
                    placeholder="Describe your project..."
                    value={newProject.description}
                    onChange={(e) =>
                      setNewProject({ ...newProject, description: e.target.value })
                    }
                    className="min-h-24 resize-none"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel>Priority</FieldLabel>
                    <Select
                      value={newProject.priority}
                      onValueChange={(value) =>
                        setNewProject({ ...newProject, priority: value as Priority })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel>Due Date</FieldLabel>
                    <Input
                      type="date"
                      value={newProject.dueDate}
                      onChange={(e) =>
                        setNewProject({ ...newProject, dueDate: e.target.value })
                      }
                    />
                  </Field>
                </div>

                <Field>
                  <FieldLabel>Column</FieldLabel>
                  <Select
                    value={newProject.columnId}
                    onValueChange={(value) =>
                      setNewProject({ ...newProject, columnId: value as ColumnId })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {columns.map((col) => (
                        <SelectItem key={col.id} value={col.id}>
                          {col.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel>Assign Members</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {mockMembers.map((member) => (
                      <button
                        key={member.id}
                        onClick={() => toggleMember(member.id)}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                          newProject.members.includes(member.id)
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
                        }`}
                      >
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-[10px]">
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                        {member.name.split(" ")[0]}
                        {newProject.members.includes(member.id) && (
                          <X className="h-3 w-3" />
                        )}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>

              <SheetFooter className="mt-6">
                <Button
                  variant="outline"
                  onClick={() => setIsSheetOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateProject}
                  disabled={!newProject.name.trim()}
                  className="bg-primary hover:bg-primary/90"
                >
                  Create Project
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Kanban Board */}
      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4 min-w-max">
          {columns.map((column) => {
            const columnProjects = getProjectsByColumn(column.id)
            return (
              <div
                key={column.id}
                className="flex w-80 flex-shrink-0 flex-col rounded-xl bg-secondary/30 border border-border/40"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between p-4 border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <div className={`h-2.5 w-2.5 rounded-full ${column.color}`} />
                    <h3 className="font-semibold text-foreground">{column.title}</h3>
                    <Badge
                      variant="secondary"
                      className="ml-1 h-5 min-w-5 justify-center px-1.5 text-xs"
                    >
                      {columnProjects.length}
                    </Badge>
                  </div>
                </div>

                {/* Column Content */}
                <div className="flex flex-col gap-3 p-3 min-h-[200px]">
                  {columnProjects.map((project) => (
                    <Card
                      key={project.id}
                      className="group cursor-grab border-border/60 bg-card hover:border-border/80 transition-all hover:shadow-md active:cursor-grabbing"
                    >
                      <div className="p-4">
                        {/* Drag Handle + Priority */}
                        <div className="flex items-center justify-between mb-3">
                          <Badge
                            variant="outline"
                            className={`text-xs ${priorityColors[project.priority]}`}
                          >
                            {project.priority}
                          </Badge>
                          <GripVertical className="h-4 w-4 text-muted-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        {/* Project Name */}
                        <h4 className="font-medium text-foreground mb-2">
                          {project.name}
                        </h4>

                        {/* Progress */}
                        <div className="flex items-center gap-2 mb-3">
                          <Progress value={project.progress} className="h-1.5 flex-1" />
                          <span className="text-xs text-muted-foreground">
                            {project.progress}%
                          </span>
                        </div>

                        {/* Due Date */}
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                          <Calendar className="h-3.5 w-3.5" />
                          {project.dueDate}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-3 border-t border-border/40">
                          {/* Members */}
                          <div className="flex -space-x-2">
                            {project.members.slice(0, 3).map((member, idx) => (
                              <Avatar
                                key={member.id}
                                className="h-6 w-6 border-2 border-card"
                                style={{ zIndex: 3 - idx }}
                              >
                                <AvatarFallback className="bg-primary/10 text-primary text-[9px]">
                                  {member.initials}
                                </AvatarFallback>
                              </Avatar>
                            ))}
                            {project.members.length > 3 && (
                              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-muted text-[9px] font-medium text-muted-foreground">
                                +{project.members.length - 3}
                              </div>
                            )}
                          </div>

                          {/* Comments & Attachments */}
                          <div className="flex items-center gap-3 text-muted-foreground">
                            <div className="flex items-center gap-1 text-xs">
                              <MessageSquare className="h-3.5 w-3.5" />
                              {project.comments}
                            </div>
                            <div className="flex items-center gap-1 text-xs">
                              <Paperclip className="h-3.5 w-3.5" />
                              {project.attachments}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Add Project Button */}
                <div className="p-3 pt-0">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
                    onClick={() => handleAddToColumn(column.id)}
                  >
                    <Plus className="h-4 w-4" />
                    Add Project
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
