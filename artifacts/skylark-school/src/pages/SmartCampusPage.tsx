import { useState, useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Bell, MapPin, Camera, AlertTriangle, Users, CheckCircle, XCircle, Clock } from "lucide-react";

const attendanceData = [
  { name: "Arjun Mehta", grade: "Grade 9A", present: 88, absent: 12, status: "present" },
  { name: "Priya Sharma", grade: "Grade 9A", present: 95, absent: 5, status: "present" },
  { name: "Rohan Gupta", grade: "Grade 9B", present: 72, absent: 28, status: "absent" },
  { name: "Sneha Patel", grade: "Grade 10A", present: 91, absent: 9, status: "present" },
  { name: "Dev Nair", grade: "Grade 10B", present: 65, absent: 35, status: "late" },
];

const notifications = [
  { title: "Science Fair Registration Open", time: "2 hours ago", type: "info" },
  { title: "Parent-Teacher Meeting: Nov 18", time: "Yesterday", type: "info" },
  { title: "Library timings updated", time: "2 days ago", type: "update" },
  { title: "Sports Day rehearsal tomorrow", time: "3 days ago", type: "event" },
  { title: "Fee payment reminder", time: "1 week ago", type: "alert" },
];

const cameraLabels = ["Main Gate", "Corridor A", "Playground", "Library", "Cafeteria", "Lab Block"];

const statusIcon = (status: string) => {
  if (status === "present") return <CheckCircle className="w-4 h-4 text-green-500" />;
  if (status === "absent") return <XCircle className="w-4 h-4 text-red-500" />;
  return <Clock className="w-4 h-4 text-yellow-500" />;
};

export default function SmartCampusPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  useEffect(() => {
    setPageMeta({
      title: isAuthenticated ? "Smart Campus Dashboard — The Sky Lark School" : "Smart Campus Login — The Sky Lark School",
      description: "The Sky Lark School Smart Campus — live CCTV feeds, real-time bus tracking, attendance board, notifications, and emergency alert system.",
    });
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border shadow-xl rounded-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-primary mb-2">Smart Campus</h1>
            <p className="text-sm text-muted-foreground">Login to access live campus features.</p>
            <div className="mt-4 p-3 bg-muted/60 rounded-lg text-xs text-muted-foreground">
              Demo credentials: <span className="font-mono font-bold">parent@skylark.edu</span> / <span className="font-mono font-bold">demo123</span>
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sc-email">Email</Label>
              <Input id="sc-email" defaultValue="parent@skylark.edu" data-testid="input-sc-email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sc-password">Password</Label>
              <Input id="sc-password" type="password" defaultValue="demo123" data-testid="input-sc-password" autoComplete="current-password" />
            </div>
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-sc-login">Login</Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 bg-muted/10 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-primary">Live Dashboard</h1>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
              Live
            </Badge>
            <Button variant="outline" onClick={() => setIsAuthenticated(false)} data-testid="button-sc-logout">Logout</Button>
          </div>
        </div>

        <Tabs defaultValue="parent" className="space-y-8">
          <TabsList className="bg-card border">
            <TabsTrigger value="parent" data-testid="tab-parent-view">Parent View</TabsTrigger>
            <TabsTrigger value="admin" data-testid="tab-admin-view">Admin View</TabsTrigger>
          </TabsList>

          <TabsContent value="parent" className="space-y-8">
            {/* Top Row: CCTV + Bus Tracking */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* CCTV Feed */}
              <div className="lg:col-span-2 bg-card border rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Camera className="w-5 h-5" /> Campus CCTV <span className="text-xs font-normal text-muted-foreground">(Demo Feed)</span>
                  </h2>
                  <span className="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold px-2 py-1 rounded-full animate-pulse">LIVE</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {cameraLabels.map((label, i) => (
                    <div key={i} className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg relative overflow-hidden flex items-center justify-center border border-border/40" data-testid={`cctv-feed-${i}`}>
                      <div className="absolute inset-0 backdrop-blur-sm bg-black/30 flex flex-col items-center justify-center gap-1">
                        <Camera className="w-7 h-7 text-white/40" />
                        <span className="text-[9px] text-white/40 font-mono">ENCRYPTED</span>
                      </div>
                      <div className="absolute top-2 left-2 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-[9px] text-white/80 font-mono font-bold">REC</span>
                      </div>
                      <div className="absolute bottom-2 left-2 text-[9px] text-white/80 font-mono bg-black/60 px-1.5 py-0.5 rounded">{label}</div>
                      <div className="absolute bottom-2 right-2 text-[9px] text-white/60 font-mono">
                        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bus Tracking + Notifications */}
              <div className="space-y-6">
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                  <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><MapPin className="w-5 h-5" /> Bus Tracking</h2>
                  <div className="h-40 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-xl relative overflow-hidden border border-border/40 flex items-center justify-center">
                    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(59,130,246,0.2) 0%, transparent 60%), radial-gradient(circle at 70% 70%, rgba(16,185,129,0.1) 0%, transparent 50%)' }} />
                    <div className="absolute w-3 h-3 bg-primary rounded-full animate-ping" style={{ left: '45%', top: '35%' }} />
                    <div className="absolute w-2 h-2 bg-accent rounded-full" style={{ left: '46%', top: '36%' }} />
                    <div className="absolute text-[9px] text-primary/80 font-mono font-bold" style={{ left: '52%', top: '28%' }}>Route 4A</div>
                  </div>
                  <div className="mt-3 flex justify-between text-sm">
                    <div><p className="font-bold">Route 4A</p><p className="text-muted-foreground text-xs">Sector 12 — Campus</p></div>
                    <div className="text-right"><p className="font-bold text-green-600">10 mins</p><p className="text-muted-foreground text-xs">ETA</p></div>
                  </div>
                </div>

                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                  <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><Bell className="w-5 h-5" /> Notifications</h2>
                  <div className="space-y-2">
                    {notifications.slice(0, 3).map((notif, i) => (
                      <div key={i} className="p-3 bg-muted/40 rounded-lg text-sm border border-border/40" data-testid={`notification-${i}`}>
                        <p className="font-semibold text-foreground text-xs">{notif.title}</p>
                        <p className="text-muted-foreground text-xs mt-0.5">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Board */}
            <div className="bg-card border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-5 h-5" />
                <h2 className="text-xl font-bold">Attendance Board</h2>
                <Badge variant="outline" className="ml-auto text-xs">Today — {new Date().toLocaleDateString()}</Badge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm" data-testid="attendance-table">
                  <thead>
                    <tr className="border-b border-border/60">
                      <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Student</th>
                      <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Grade</th>
                      <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Today</th>
                      <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Present %</th>
                      <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Absent Days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceData.map((student, i) => (
                      <tr key={i} className="border-b border-border/30 hover:bg-muted/30 transition-colors" data-testid={`attendance-row-${i}`}>
                        <td className="py-3 px-4 font-medium">{student.name}</td>
                        <td className="py-3 px-4 text-muted-foreground">{student.grade}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1.5">
                            {statusIcon(student.status)}
                            <span className="capitalize text-xs">{student.status}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-green-500 rounded-full" style={{ width: `${student.present}%` }} />
                            </div>
                            <span className="font-bold text-green-600">{student.present}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center text-red-500 font-medium">{student.absent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="admin" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-2xl p-6">
                <p className="text-muted-foreground text-sm mb-1">Total Students</p>
                <p className="text-3xl font-bold font-serif text-primary">4,521</p>
                <p className="text-xs text-green-600 mt-1">+12 this month</p>
              </div>
              <div className="bg-card border rounded-2xl p-6">
                <p className="text-muted-foreground text-sm mb-1">Today Present</p>
                <p className="text-3xl font-bold font-serif text-green-600">4,183</p>
                <p className="text-xs text-muted-foreground mt-1">92.5% attendance</p>
              </div>
              <div className="bg-card border rounded-2xl p-6">
                <p className="text-muted-foreground text-sm mb-1">Active Alerts</p>
                <p className="text-3xl font-bold font-serif text-yellow-600">2</p>
                <p className="text-xs text-muted-foreground mt-1">Maintenance pending</p>
              </div>
            </div>

            {/* Emergency Alert */}
            <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <AlertTriangle className="w-10 h-10 text-destructive" />
                <div>
                  <h2 className="text-2xl font-bold text-destructive">Emergency Alert System</h2>
                  <p className="text-sm text-destructive/70">Triggers campus-wide alarm and notifies all parents and staff immediately.</p>
                </div>
              </div>
              {alertSent ? (
                <div className="bg-destructive/20 rounded-xl p-4 text-center text-destructive font-bold">
                  Alert Sent — All parties notified.
                </div>
              ) : alertOpen ? (
                <div className="bg-card border border-destructive/30 rounded-xl p-6 space-y-4 max-w-sm">
                  <p className="font-semibold text-sm">Are you sure? This will notify all parents and staff.</p>
                  <div className="flex gap-3">
                    <Button variant="destructive" className="flex-1" onClick={() => { setAlertSent(true); setAlertOpen(false); }} data-testid="button-confirm-alert">Confirm — Send Alert</Button>
                    <Button variant="outline" className="flex-1" onClick={() => setAlertOpen(false)} data-testid="button-cancel-alert">Cancel</Button>
                  </div>
                </div>
              ) : (
                <Button variant="destructive" size="lg" className="font-bold tracking-widest" onClick={() => setAlertOpen(true)} data-testid="button-send-alert">
                  SEND EMERGENCY ALERT
                </Button>
              )}
            </div>

            {/* All Notifications */}
            <div className="bg-card border rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Bell className="w-5 h-5" /> All Notifications</h2>
              <div className="space-y-3">
                {notifications.map((notif, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-muted/40 rounded-xl border border-border/40">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-sm">{notif.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
