"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Eye,
  EyeOff,
  Shield,
  Users,
  Clock,
  FileText,
  Camera,
  Settings,
  Plus,
  Edit,
  Trash2,
  Upload,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  Timer,
  Calendar,
  Filter,
  Save,
  X,
  Download,
  UserX,
  TrendingUp,
  AlertTriangle,
  BarChart3,
} from "lucide-react"

interface Employee {
  id: string
  name: string
  email: string
  department: string
  position: string
  employeeId: string
  status: "active" | "inactive"
  joinDate: string
  photo?: string
}

interface AttendanceRecord {
  id: string
  employeeId: string
  employeeName: string
  employeePhoto?: string
  department: string
  checkInTime?: string
  checkOutTime?: string
  status: "present" | "late" | "absent" | "half-day"
  breakTimes: { out: string; in?: string }[]
  totalBreakMinutes: number
  workingHours?: string
  cctvPhoto?: string
  notes?: string
}

const mockEmployees: Employee[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@company.com",
    department: "Engineering",
    position: "Senior Developer",
    employeeId: "EMP001",
    status: "active",
    joinDate: "2023-01-15",
    photo: "/professional-man-headshot.png",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    department: "Marketing",
    position: "Marketing Manager",
    employeeId: "EMP002",
    status: "active",
    joinDate: "2023-03-20",
    photo: "/professional-woman-headshot.png",
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "michael.brown@company.com",
    department: "Sales",
    position: "Sales Representative",
    employeeId: "EMP003",
    status: "inactive",
    joinDate: "2022-11-10",
    photo: "/professional-man-headshot.png",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.davis@company.com",
    department: "HR",
    position: "HR Specialist",
    employeeId: "EMP004",
    status: "active",
    joinDate: "2023-05-08",
    photo: "/professional-woman-headshot.png",
  },
  {
    id: "5",
    name: "David Wilson",
    email: "david.wilson@company.com",
    department: "Finance",
    position: "Financial Analyst",
    employeeId: "EMP005",
    status: "active",
    joinDate: "2023-02-14",
    photo: "/professional-man-headshot.png",
  },
]

const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: "1",
    employeeId: "EMP001",
    employeeName: "John Smith",
    employeePhoto: "/professional-man-headshot.png",
    department: "Engineering",
    checkInTime: "08:58",
    checkOutTime: "18:15",
    status: "present",
    breakTimes: [
      { out: "12:00", in: "12:45" },
      { out: "15:30", in: "15:45" },
    ],
    totalBreakMinutes: 60,
    workingHours: "8h 32m",
    cctvPhoto: "/professional-man-headshot.png",
    notes: "On time arrival",
  },
  {
    id: "2",
    employeeId: "EMP002",
    employeeName: "Sarah Johnson",
    employeePhoto: "/professional-woman-headshot.png",
    department: "Marketing",
    checkInTime: "09:12",
    checkOutTime: "18:05",
    status: "late",
    breakTimes: [{ out: "12:15", in: "13:00" }],
    totalBreakMinutes: 45,
    workingHours: "8h 8m",
    cctvPhoto: "/professional-woman-headshot.png",
    notes: "Late arrival - traffic",
  },
  {
    id: "3",
    employeeId: "EMP003",
    employeeName: "Michael Brown",
    employeePhoto: "/professional-man-headshot.png",
    department: "Sales",
    status: "absent",
    breakTimes: [],
    totalBreakMinutes: 0,
    notes: "Sick leave",
  },
  {
    id: "4",
    employeeId: "EMP004",
    employeeName: "Emily Davis",
    employeePhoto: "/professional-woman-headshot.png",
    department: "HR",
    checkInTime: "09:05",
    checkOutTime: "14:30",
    status: "half-day",
    breakTimes: [{ out: "12:00", in: "12:30" }],
    totalBreakMinutes: 30,
    workingHours: "5h 25m",
    cctvPhoto: "/professional-woman-headshot.png",
    notes: "Personal appointment",
  },
  {
    id: "5",
    employeeId: "EMP005",
    employeeName: "David Wilson",
    employeePhoto: "/professional-man-headshot.png",
    department: "Finance",
    checkInTime: "08:55",
    status: "present",
    breakTimes: [{ out: "11:45", in: "12:30" }, { out: "15:00" }],
    totalBreakMinutes: 45,
    workingHours: "In progress",
    cctvPhoto: "/professional-man-headshot.png",
    notes: "Currently on break",
  },
]

export default function CCTVAttendancePortal() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [employees, setEmployees] = useState<Employee[]>(mockEmployees)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [newEmployee, setNewEmployee] = useState<Partial<Employee>>({
    name: "",
    email: "",
    department: "",
    position: "",
    employeeId: "",
    status: "active",
  })

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(mockAttendanceRecords)
  const [attendanceSearchTerm, setAttendanceSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [editingAttendance, setEditingAttendance] = useState<AttendanceRecord | null>(null)
  const [editAttendanceForm, setEditAttendanceForm] = useState<Partial<AttendanceRecord>>({})

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple demo login - in real app, this would validate against backend
    if (email && password) {
      setIsLoggedIn(true)
    }
  }

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const filteredAttendanceRecords = attendanceRecords.filter((record) => {
    const matchesSearch =
      record.employeeName.toLowerCase().includes(attendanceSearchTerm.toLowerCase()) ||
      record.employeeId.toLowerCase().includes(attendanceSearchTerm.toLowerCase()) ||
      record.department.toLowerCase().includes(attendanceSearchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || record.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const attendanceStats = {
    present: attendanceRecords.filter((r) => r.status === "present").length,
    late: attendanceRecords.filter((r) => r.status === "late").length,
    absent: attendanceRecords.filter((r) => r.status === "absent").length,
    halfDay: attendanceRecords.filter((r) => r.status === "half-day").length,
    total: attendanceRecords.length,
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "late":
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      case "absent":
        return <XCircle className="w-4 h-4 text-red-600" />
      case "half-day":
        return <Timer className="w-4 h-4 text-yellow-600" />
      default:
        return <Clock className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "present":
        return "default"
      case "late":
        return "secondary"
      case "absent":
        return "destructive"
      case "half-day":
        return "outline"
      default:
        return "secondary"
    }
  }

  const handleEditAttendance = (record: AttendanceRecord) => {
    setEditingAttendance(record)
    setEditAttendanceForm({
      ...record,
      breakTimes: [...record.breakTimes],
    })
  }

  const handleUpdateAttendance = () => {
    if (editingAttendance && editAttendanceForm) {
      // Calculate total break minutes
      const totalBreakMinutes =
        editAttendanceForm.breakTimes?.reduce((total, breakTime) => {
          if (breakTime.out && breakTime.in) {
            const outTime = new Date(`2000-01-01T${breakTime.out}:00`)
            const inTime = new Date(`2000-01-01T${breakTime.in}:00`)
            const diffMinutes = (inTime.getTime() - outTime.getTime()) / (1000 * 60)
            return total + diffMinutes
          }
          return total
        }, 0) || 0

      // Calculate working hours if both check-in and check-out are present
      let workingHours = editAttendanceForm.workingHours
      if (editAttendanceForm.checkInTime && editAttendanceForm.checkOutTime) {
        const checkIn = new Date(`2000-01-01T${editAttendanceForm.checkInTime}:00`)
        const checkOut = new Date(`2000-01-01T${editAttendanceForm.checkOutTime}:00`)
        const totalMinutes = (checkOut.getTime() - checkIn.getTime()) / (1000 * 60) - totalBreakMinutes
        const hours = Math.floor(totalMinutes / 60)
        const minutes = Math.round(totalMinutes % 60)
        workingHours = `${hours}h ${minutes}m`
      }

      const updatedRecord: AttendanceRecord = {
        ...editingAttendance,
        ...editAttendanceForm,
        totalBreakMinutes,
        workingHours,
        notes: editAttendanceForm.notes || editingAttendance.notes,
      } as AttendanceRecord

      setAttendanceRecords(
        attendanceRecords.map((record) => (record.id === editingAttendance.id ? updatedRecord : record)),
      )

      setEditingAttendance(null)
      setEditAttendanceForm({})
    }
  }

  const addBreakTime = () => {
    const currentBreaks = editAttendanceForm.breakTimes || []
    setEditAttendanceForm({
      ...editAttendanceForm,
      breakTimes: [...currentBreaks, { out: "", in: "" }],
    })
  }

  const updateBreakTime = (index: number, field: "out" | "in", value: string) => {
    const currentBreaks = [...(editAttendanceForm.breakTimes || [])]
    currentBreaks[index] = { ...currentBreaks[index], [field]: value }
    setEditAttendanceForm({
      ...editAttendanceForm,
      breakTimes: currentBreaks,
    })
  }

  const removeBreakTime = (index: number) => {
    const currentBreaks = [...(editAttendanceForm.breakTimes || [])]
    currentBreaks.splice(index, 1)
    setEditAttendanceForm({
      ...editAttendanceForm,
      breakTimes: currentBreaks,
    })
  }

  const handleAddEmployee = () => {
    if (newEmployee.name && newEmployee.email && newEmployee.employeeId) {
      const employee: Employee = {
        id: Date.now().toString(),
        name: newEmployee.name,
        email: newEmployee.email,
        department: newEmployee.department || "",
        position: newEmployee.position || "",
        employeeId: newEmployee.employeeId,
        status: newEmployee.status as "active" | "inactive",
        joinDate: new Date().toISOString().split("T")[0],
        photo: "/professional-headshot.png",
      }
      setEmployees([...employees, employee])
      setNewEmployee({
        name: "",
        email: "",
        department: "",
        position: "",
        employeeId: "",
        status: "active",
      })
      setIsAddEmployeeOpen(false)
    }
  }

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee)
    setNewEmployee(employee)
  }

  const handleUpdateEmployee = () => {
    if (editingEmployee && newEmployee.name && newEmployee.email && newEmployee.employeeId) {
      setEmployees(
        employees.map((emp) => (emp.id === editingEmployee.id ? ({ ...emp, ...newEmployee } as Employee) : emp)),
      )
      setEditingEmployee(null)
      setNewEmployee({
        name: "",
        email: "",
        department: "",
        position: "",
        employeeId: "",
        status: "active",
      })
    }
  }

  const handleDeleteEmployee = (id: string) => {
    setEmployees(employees.filter((emp) => emp.id !== id))
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl font-bold text-balance">CCTV Attendance Portal</CardTitle>
            <CardDescription className="text-pretty">
              Secure admin access for employee attendance management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Admin Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Button type="submit" className="w-full">
                Sign In to Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">CCTV Attendance Portal</h1>
              <p className="text-sm text-muted-foreground">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Live Monitoring
            </Badge>
            <ThemeToggle />
            <Button variant="outline" onClick={() => setIsLoggedIn(false)}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard" className="gap-2">
              <Clock className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="employees" className="gap-2">
              <Users className="w-4 h-4" />
              Employees
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="gap-2">
              <Camera className="w-4 h-4" />
              Live Monitor
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <FileText className="w-4 h-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Present Today</CardTitle>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{attendanceStats.present}</div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((attendanceStats.present / attendanceStats.total) * 100)}% of total employees
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Late Arrivals</CardTitle>
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">{attendanceStats.late}</div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((attendanceStats.late / attendanceStats.total) * 100)}% of total employees
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Absent</CardTitle>
                  <XCircle className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{attendanceStats.absent}</div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((attendanceStats.absent / attendanceStats.total) * 100)}% of total employees
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Half Day</CardTitle>
                  <Timer className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">{attendanceStats.halfDay}</div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((attendanceStats.halfDay / attendanceStats.total) * 100)}% of total employees
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Attendance Tracking</CardTitle>
                    <CardDescription>Real-time CCTV attendance monitoring with detailed time logs</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <Input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-auto"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search attendance records..."
                      value={attendanceSearchTerm}
                      onChange={(e) => setAttendanceSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-40">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="present">Present</SelectItem>
                      <SelectItem value="late">Late</SelectItem>
                      <SelectItem value="absent">Absent</SelectItem>
                      <SelectItem value="half-day">Half Day</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Check In</TableHead>
                        <TableHead>Check Out</TableHead>
                        <TableHead>Break Time</TableHead>
                        <TableHead>Working Hours</TableHead>
                        <TableHead>CCTV Proof</TableHead>
                        <TableHead>Notes</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAttendanceRecords.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarImage
                                  src={record.employeePhoto || "/placeholder.svg"}
                                  alt={record.employeeName}
                                />
                                <AvatarFallback>
                                  {record.employeeName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{record.employeeName}</div>
                                <div className="text-sm text-muted-foreground">
                                  {record.employeeId} • {record.department}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={getStatusBadgeVariant(record.status)} className="gap-1">
                              {getStatusIcon(record.status)}
                              {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {record.checkInTime || <span className="text-muted-foreground">--:--</span>}
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {record.checkOutTime || <span className="text-muted-foreground">--:--</span>}
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {record.breakTimes.length > 0 ? (
                                <div className="space-y-1">
                                  {record.breakTimes.map((breakTime, index) => (
                                    <div key={index} className="font-mono text-xs">
                                      {breakTime.out} - {breakTime.in || "ongoing"}
                                    </div>
                                  ))}
                                  <div className="text-muted-foreground text-xs">
                                    Total: {record.totalBreakMinutes}m
                                  </div>
                                </div>
                              ) : (
                                <span className="text-muted-foreground">No breaks</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {record.workingHours || <span className="text-muted-foreground">--</span>}
                          </TableCell>
                          <TableCell>
                            {record.cctvPhoto ? (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="sm" className="gap-1">
                                    <Camera className="w-4 h-4" />
                                    View
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md">
                                  <DialogHeader>
                                    <DialogTitle>CCTV Attendance Proof</DialogTitle>
                                    <DialogDescription>
                                      Photo captured during attendance marking for {record.employeeName}
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="flex justify-center">
                                    <img
                                      src={record.cctvPhoto || "/placeholder.svg"}
                                      alt={`CCTV proof for ${record.employeeName}`}
                                      className="max-w-full h-auto rounded-lg border"
                                    />
                                  </div>
                                  <div className="text-sm text-muted-foreground text-center">
                                    Captured: {record.checkInTime || "N/A"}
                                  </div>
                                </DialogContent>
                              </Dialog>
                            ) : (
                              <span className="text-muted-foreground text-sm">No photo</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="text-sm max-w-32 truncate" title={record.notes}>
                              {record.notes || <span className="text-muted-foreground">--</span>}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm" onClick={() => handleEditAttendance(record)}>
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle>Edit Attendance Record</DialogTitle>
                                  <DialogDescription>
                                    Manually adjust attendance data for {record.employeeName} - {selectedDate}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-6">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-status">Attendance Status</Label>
                                      <Select
                                        value={editAttendanceForm.status || record.status}
                                        onValueChange={(value) =>
                                          setEditAttendanceForm({
                                            ...editAttendanceForm,
                                            status: value as "present" | "late" | "absent" | "half-day",
                                          })
                                        }
                                      >
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="present">Present</SelectItem>
                                          <SelectItem value="late">Late</SelectItem>
                                          <SelectItem value="absent">Absent</SelectItem>
                                          <SelectItem value="half-day">Half Day</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-working-hours">Working Hours</Label>
                                      <Input
                                        id="edit-working-hours"
                                        value={editAttendanceForm.workingHours || record.workingHours || ""}
                                        onChange={(e) =>
                                          setEditAttendanceForm({
                                            ...editAttendanceForm,
                                            workingHours: e.target.value,
                                          })
                                        }
                                        placeholder="8h 30m"
                                      />
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-checkin">Check In Time</Label>
                                      <Input
                                        id="edit-checkin"
                                        type="time"
                                        value={editAttendanceForm.checkInTime || record.checkInTime || ""}
                                        onChange={(e) =>
                                          setEditAttendanceForm({
                                            ...editAttendanceForm,
                                            checkInTime: e.target.value,
                                          })
                                        }
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-checkout">Check Out Time</Label>
                                      <Input
                                        id="edit-checkout"
                                        type="time"
                                        value={editAttendanceForm.checkOutTime || record.checkOutTime || ""}
                                        onChange={(e) =>
                                          setEditAttendanceForm({
                                            ...editAttendanceForm,
                                            checkOutTime: e.target.value,
                                          })
                                        }
                                      />
                                    </div>
                                  </div>

                                  <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                      <Label>Break Times</Label>
                                      <Button type="button" variant="outline" size="sm" onClick={addBreakTime}>
                                        <Plus className="w-4 h-4 mr-1" />
                                        Add Break
                                      </Button>
                                    </div>
                                    <div className="space-y-3">
                                      {(editAttendanceForm.breakTimes || record.breakTimes || []).map(
                                        (breakTime, index) => (
                                          <div key={index} className="flex items-center gap-2 p-3 border rounded-lg">
                                            <div className="flex-1 grid grid-cols-2 gap-2">
                                              <div className="space-y-1">
                                                <Label className="text-xs">Break Out</Label>
                                                <Input
                                                  type="time"
                                                  value={breakTime.out}
                                                  onChange={(e) => updateBreakTime(index, "out", e.target.value)}
                                                  className="h-8"
                                                />
                                              </div>
                                              <div className="space-y-1">
                                                <Label className="text-xs">Break In</Label>
                                                <Input
                                                  type="time"
                                                  value={breakTime.in || ""}
                                                  onChange={(e) => updateBreakTime(index, "in", e.target.value)}
                                                  className="h-8"
                                                />
                                              </div>
                                            </div>
                                            <Button
                                              type="button"
                                              variant="ghost"
                                              size="sm"
                                              onClick={() => removeBreakTime(index)}
                                              className="text-destructive hover:text-destructive"
                                            >
                                              <X className="w-4 h-4" />
                                            </Button>
                                          </div>
                                        ),
                                      )}
                                      {(editAttendanceForm.breakTimes || record.breakTimes || []).length === 0 && (
                                        <div className="text-center py-4 text-muted-foreground text-sm">
                                          No break times recorded
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  <div className="space-y-2">
                                    <Label htmlFor="edit-notes">Notes / Reason for Manual Edit</Label>
                                    <Textarea
                                      id="edit-notes"
                                      value={editAttendanceForm.notes || record.notes || ""}
                                      onChange={(e) =>
                                        setEditAttendanceForm({
                                          ...editAttendanceForm,
                                          notes: e.target.value,
                                        })
                                      }
                                      placeholder="Add notes about manual attendance adjustment..."
                                      rows={3}
                                    />
                                  </div>

                                  <div className="bg-muted/50 p-4 rounded-lg">
                                    <h4 className="font-medium text-sm mb-2">Manual Edit Warning</h4>
                                    <p className="text-sm text-muted-foreground">
                                      This action will override CCTV-detected attendance data. Please ensure accuracy
                                      and document the reason for manual adjustment in the notes field.
                                    </p>
                                  </div>
                                </div>
                                <DialogFooter>
                                  <Button
                                    variant="outline"
                                    onClick={() => {
                                      setEditingAttendance(null)
                                      setEditAttendanceForm({})
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                  <Button onClick={handleUpdateAttendance} className="gap-2">
                                    <Save className="w-4 h-4" />
                                    Save Changes
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {filteredAttendanceRecords.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No attendance records found matching your criteria</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="employees" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Employee Management</CardTitle>
                    <CardDescription>
                      Manage employee records and face recognition data for CCTV attendance tracking
                    </CardDescription>
                  </div>
                  <Dialog open={isAddEmployeeOpen} onOpenChange={setIsAddEmployeeOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Employee
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add New Employee</DialogTitle>
                        <DialogDescription>
                          Enter employee details and upload photo for face recognition
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                              id="name"
                              value={newEmployee.name || ""}
                              onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                              placeholder="John Smith"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="employeeId">Employee ID</Label>
                            <Input
                              id="employeeId"
                              value={newEmployee.employeeId || ""}
                              onChange={(e) => setNewEmployee({ ...newEmployee, employeeId: e.target.value })}
                              placeholder="EMP001"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newEmployee.email || ""}
                            onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                            placeholder="john.smith@company.com"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="department">Department</Label>
                            <Select
                              value={newEmployee.department || ""}
                              onValueChange={(value) => setNewEmployee({ ...newEmployee, department: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select department" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Engineering">Engineering</SelectItem>
                                <SelectItem value="Marketing">Marketing</SelectItem>
                                <SelectItem value="Sales">Sales</SelectItem>
                                <SelectItem value="HR">Human Resources</SelectItem>
                                <SelectItem value="Finance">Finance</SelectItem>
                                <SelectItem value="Operations">Operations</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="position">Position</Label>
                            <Input
                              id="position"
                              value={newEmployee.position || ""}
                              onChange={(e) => setNewEmployee({ ...newEmployee, position: e.target.value })}
                              placeholder="Senior Developer"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Employee Photo (Face Recognition)</Label>
                          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                            <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">Upload employee photo for CCTV recognition</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Recommended: Clear headshot, good lighting
                            </p>
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddEmployeeOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleAddEmployee}>Add Employee</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search employees..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Total: {employees.length}</span>
                    <span>•</span>
                    <span>Active: {employees.filter((e) => e.status === "active").length}</span>
                  </div>
                </div>

                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>ID</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Position</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Join Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredEmployees.map((employee) => (
                        <TableRow key={employee.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={employee.photo || "/placeholder.svg"} alt={employee.name} />
                                <AvatarFallback>
                                  {employee.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{employee.name}</div>
                                <div className="text-sm text-muted-foreground">{employee.email}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-sm">{employee.employeeId}</TableCell>
                          <TableCell>{employee.department}</TableCell>
                          <TableCell>{employee.position}</TableCell>
                          <TableCell>
                            <Badge variant={employee.status === "active" ? "default" : "secondary"}>
                              {employee.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(employee.joinDate).toLocaleDateString()}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="sm" onClick={() => handleEditEmployee(employee)}>
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md">
                                  <DialogHeader>
                                    <DialogTitle>Edit Employee</DialogTitle>
                                    <DialogDescription>Update employee information and settings</DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div className="space-y-2">
                                        <Label htmlFor="edit-name">Full Name</Label>
                                        <Input
                                          id="edit-name"
                                          value={newEmployee.name || ""}
                                          onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label htmlFor="edit-employeeId">Employee ID</Label>
                                        <Input
                                          id="edit-employeeId"
                                          value={newEmployee.employeeId || ""}
                                          onChange={(e) =>
                                            setNewEmployee({ ...newEmployee, employeeId: e.target.value })
                                          }
                                        />
                                      </div>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-email">Email Address</Label>
                                      <Input
                                        id="edit-email"
                                        type="email"
                                        value={newEmployee.email || ""}
                                        onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                                      />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                      <div className="space-y-2">
                                        <Label htmlFor="edit-department">Department</Label>
                                        <Select
                                          value={newEmployee.department || ""}
                                          onValueChange={(value) =>
                                            setNewEmployee({ ...newEmployee, department: value })
                                          }
                                        >
                                          <SelectTrigger>
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent>
                                            <SelectItem value="Engineering">Engineering</SelectItem>
                                            <SelectItem value="Marketing">Marketing</SelectItem>
                                            <SelectItem value="Sales">Sales</SelectItem>
                                            <SelectItem value="HR">Human Resources</SelectItem>
                                            <SelectItem value="Finance">Finance</SelectItem>
                                            <SelectItem value="Operations">Operations</SelectItem>
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      <div className="space-y-2">
                                        <Label htmlFor="edit-position">Position</Label>
                                        <Input
                                          id="edit-position"
                                          value={newEmployee.position || ""}
                                          onChange={(e) => setNewEmployee({ ...newEmployee, position: e.target.value })}
                                        />
                                      </div>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-status">Status</Label>
                                      <Select
                                        value={newEmployee.status || "active"}
                                        onValueChange={(value) =>
                                          setNewEmployee({ ...newEmployee, status: value as "active" | "inactive" })
                                        }
                                      >
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="active">Active</SelectItem>
                                          <SelectItem value="inactive">Inactive</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button variant="outline" onClick={() => setEditingEmployee(null)}>
                                      Cancel
                                    </Button>
                                    <Button onClick={handleUpdateEmployee}>Update Employee</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteEmployee(employee.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {filteredEmployees.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No employees found matching your search</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring">
            <Card>
              <CardHeader>
                <CardTitle>Live CCTV Monitoring</CardTitle>
                <CardDescription>Real-time camera feeds and attendance detection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Camera className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Live CCTV monitoring interface will be displayed here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <div className="space-y-6">
              {/* Report Filters */}
              <Card>
                <CardHeader>
                  <CardTitle>Generate Reports</CardTitle>
                  <CardDescription>Filter and export attendance data</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Report Type</label>
                      <Select defaultValue="daily">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily Report</SelectItem>
                          <SelectItem value="weekly">Weekly Report</SelectItem>
                          <SelectItem value="monthly">Monthly Report</SelectItem>
                          <SelectItem value="custom">Custom Range</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Department</label>
                      <Select defaultValue="all">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Departments</SelectItem>
                          <SelectItem value="engineering">Engineering</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="sales">Sales</SelectItem>
                          <SelectItem value="hr">Human Resources</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">From Date</label>
                      <Input type="date" defaultValue="2024-01-15" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">To Date</label>
                      <Input type="date" defaultValue="2024-01-15" />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button>
                      <Search className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export Excel
                    </Button>
                    <Button variant="outline">
                      <FileText className="w-4 h-4 mr-2" />
                      Export PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Report Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Present</p>
                        <p className="text-2xl font-bold text-green-600">847</p>
                      </div>
                      <Users className="w-8 h-8 text-green-600" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">+12% from last period</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Absent</p>
                        <p className="text-2xl font-bold text-red-600">23</p>
                      </div>
                      <UserX className="w-8 h-8 text-red-600" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">-5% from last period</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Late Arrivals</p>
                        <p className="text-2xl font-bold text-yellow-600">156</p>
                      </div>
                      <Clock className="w-8 h-8 text-yellow-600" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">+3% from last period</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Half Days</p>
                        <p className="text-2xl font-bold text-blue-600">34</p>
                      </div>
                      <Calendar className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">-2% from last period</p>
                  </CardContent>
                </Card>
              </div>

              {/* Department-wise Report */}
              <Card>
                <CardHeader>
                  <CardTitle>Department-wise Attendance</CardTitle>
                  <CardDescription>Attendance breakdown by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { dept: "Engineering", present: 45, absent: 3, late: 8, total: 48, percentage: 93.8 },
                      { dept: "Marketing", present: 28, absent: 2, late: 4, total: 30, percentage: 93.3 },
                      { dept: "Sales", present: 35, absent: 5, late: 6, total: 40, percentage: 87.5 },
                      { dept: "Human Resources", present: 12, absent: 1, late: 2, total: 13, percentage: 92.3 },
                      { dept: "Finance", present: 18, absent: 2, late: 3, total: 20, percentage: 90.0 },
                    ].map((dept) => (
                      <div key={dept.dept} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium">{dept.dept}</h4>
                          <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              Present: {dept.present}
                            </span>
                            <span className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              Absent: {dept.absent}
                            </span>
                            <span className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                              Late: {dept.late}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold">{dept.percentage}%</div>
                          <div className="text-sm text-muted-foreground">
                            {dept.present}/{dept.total}
                          </div>
                        </div>
                        <div className="ml-4 w-24">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${dept.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Report Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Attendance Report</CardTitle>
                  <CardDescription>Individual employee attendance records</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2 font-medium">Employee</th>
                          <th className="text-left p-2 font-medium">Department</th>
                          <th className="text-left p-2 font-medium">Present Days</th>
                          <th className="text-left p-2 font-medium">Absent Days</th>
                          <th className="text-left p-2 font-medium">Late Days</th>
                          <th className="text-left p-2 font-medium">Half Days</th>
                          <th className="text-left p-2 font-medium">Attendance %</th>
                          <th className="text-left p-2 font-medium">Avg. Hours</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            name: "John Smith",
                            dept: "Engineering",
                            present: 22,
                            absent: 0,
                            late: 2,
                            half: 1,
                            percentage: 95.7,
                            hours: "8.2",
                          },
                          {
                            name: "Sarah Johnson",
                            dept: "Marketing",
                            present: 21,
                            absent: 1,
                            late: 1,
                            half: 0,
                            percentage: 91.3,
                            hours: "8.1",
                          },
                          {
                            name: "Mike Davis",
                            dept: "Sales",
                            present: 20,
                            absent: 2,
                            late: 3,
                            half: 1,
                            percentage: 87.0,
                            hours: "7.9",
                          },
                          {
                            name: "Emily Brown",
                            dept: "HR",
                            present: 23,
                            absent: 0,
                            late: 0,
                            half: 0,
                            percentage: 100.0,
                            hours: "8.3",
                          },
                          {
                            name: "David Wilson",
                            dept: "Engineering",
                            present: 21,
                            absent: 1,
                            late: 2,
                            half: 0,
                            percentage: 91.3,
                            hours: "8.0",
                          },
                        ].map((emp, index) => (
                          <tr key={index} className="border-b hover:bg-muted/50">
                            <td className="p-2">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium">
                                  {emp.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                                {emp.name}
                              </div>
                            </td>
                            <td className="p-2">{emp.dept}</td>
                            <td className="p-2">
                              <span className="inline-flex items-center gap-1 text-green-600">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                {emp.present}
                              </span>
                            </td>
                            <td className="p-2">
                              <span className="inline-flex items-center gap-1 text-red-600">
                                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                {emp.absent}
                              </span>
                            </td>
                            <td className="p-2">
                              <span className="inline-flex items-center gap-1 text-yellow-600">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                {emp.late}
                              </span>
                            </td>
                            <td className="p-2">
                              <span className="inline-flex items-center gap-1 text-blue-600">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                {emp.half}
                              </span>
                            </td>
                            <td className="p-2">
                              <span
                                className={`font-medium ${emp.percentage >= 95 ? "text-green-600" : emp.percentage >= 85 ? "text-yellow-600" : "text-red-600"}`}
                              >
                                {emp.percentage}%
                              </span>
                            </td>
                            <td className="p-2 font-mono text-sm">{emp.hours}h</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Trends and Analytics */}
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Trends</CardTitle>
                  <CardDescription>Weekly attendance patterns and insights</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-4">Weekly Attendance Pattern</h4>
                      <div className="space-y-2">
                        {[
                          { day: "Monday", percentage: 92 },
                          { day: "Tuesday", percentage: 95 },
                          { day: "Wednesday", percentage: 97 },
                          { day: "Thursday", percentage: 94 },
                          { day: "Friday", percentage: 89 },
                        ].map((day) => (
                          <div key={day.day} className="flex items-center justify-between">
                            <span className="text-sm font-medium w-20">{day.day}</span>
                            <div className="flex-1 mx-4">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-blue-500 h-2 rounded-full"
                                  style={{ width: `${day.percentage}%` }}
                                ></div>
                              </div>
                            </div>
                            <span className="text-sm font-medium w-12 text-right">{day.percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-4">Key Insights</h4>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-green-800 dark:text-green-200">
                              Improved Attendance
                            </p>
                            <p className="text-xs text-green-600 dark:text-green-400">
                              Overall attendance up 5% this month
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Friday Pattern</p>
                            <p className="text-xs text-yellow-600 dark:text-yellow-400">
                              Lower attendance on Fridays needs attention
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                          <BarChart3 className="w-5 h-5 text-blue-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Peak Hours</p>
                            <p className="text-xs text-blue-600 dark:text-blue-400">
                              Most check-ins between 8:30-9:00 AM
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
                <CardDescription>Configure attendance rules, notifications, and system preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>System configuration interface will be implemented here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
