"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDays, Clock, Phone, Mail, Building, User, Camera, History } from "lucide-react"

interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  position: string
  status: "active" | "inactive"
  joinDate: string
  photo: string
  employeeId: string
}

interface AttendanceRecord {
  date: string
  checkIn: string
  checkOut: string
  status: "present" | "late" | "absent" | "half-day"
  workingHours: string
  breaks: string[]
}

interface EmployeeDetailViewProps {
  employee: Employee | null
  isOpen: boolean
  onClose: () => void
}

export function EmployeeDetailView({ employee, isOpen, onClose }: EmployeeDetailViewProps) {
  const [activeTab, setActiveTab] = useState("overview")

  if (!employee) return null

  // Mock attendance data for demonstration
  const attendanceHistory: AttendanceRecord[] = [
    {
      date: "2024-01-15",
      checkIn: "09:00 AM",
      checkOut: "06:00 PM",
      status: "present",
      workingHours: "8h 0m",
      breaks: ["12:00 PM - 01:00 PM"],
    },
    {
      date: "2024-01-14",
      checkIn: "09:15 AM",
      checkOut: "06:00 PM",
      status: "late",
      workingHours: "7h 45m",
      breaks: ["12:30 PM - 01:30 PM"],
    },
    {
      date: "2024-01-13",
      checkIn: "09:00 AM",
      checkOut: "02:00 PM",
      status: "half-day",
      workingHours: "4h 0m",
      breaks: [],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "late":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "absent":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "half-day":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={employee.photo || "/placeholder.svg"} alt={employee.name} />
              <AvatarFallback>
                {employee.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold">{employee.name}</h2>
              <p className="text-sm text-muted-foreground">{employee.position}</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="photos">Photos</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{employee.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{employee.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{employee.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Joined {employee.joinDate}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Current Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Employment Status</span>
                    <Badge variant={employee.status === "active" ? "default" : "secondary"}>{employee.status}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Employee ID</span>
                    <span className="text-sm font-mono">{employee.employeeId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Today's Status</span>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Present</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-4 w-4" />
                  Recent Attendance History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {attendanceHistory.map((record, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-medium">{record.date}</div>
                        <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {record.checkIn} - {record.checkOut}
                        </div>
                        <div>{record.workingHours}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="photos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-4 w-4" />
                  CCTV Recognition Photos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <img
                      src={employee.photo || "/placeholder.svg"}
                      alt="Profile"
                      className="w-full h-32 object-cover rounded-lg border"
                    />
                    <p className="text-xs text-center text-muted-foreground">Profile Photo</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-32 bg-muted rounded-lg border flex items-center justify-center">
                      <Camera className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-center text-muted-foreground">Latest CCTV Capture</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-32 bg-muted rounded-lg border flex items-center justify-center">
                      <Camera className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-center text-muted-foreground">Face Recognition Data</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Employee Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium">Face Recognition</h4>
                    <p className="text-xs text-muted-foreground">Enable CCTV face detection</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium">Email Notifications</h4>
                    <p className="text-xs text-muted-foreground">Attendance alerts and reports</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium">Working Hours</h4>
                    <p className="text-xs text-muted-foreground">Set custom schedule</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
