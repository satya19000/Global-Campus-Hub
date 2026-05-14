import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, MapPin, Camera, AlertTriangle } from "lucide-react";

export default function SmartCampusPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border shadow-xl rounded-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-bold text-primary mb-2">Smart Campus</h1>
            <p className="text-sm text-muted-foreground">Login to access live campus features.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-4">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="parent@skylark.edu" />
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <Input type="password" defaultValue="demo123" />
            </div>
            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Login</Button>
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
          <Button variant="outline" onClick={() => setIsAuthenticated(false)}>Logout</Button>
        </div>

        <Tabs defaultValue="parent" className="space-y-8">
          <TabsList className="bg-card border">
            <TabsTrigger value="parent">Parent View</TabsTrigger>
            <TabsTrigger value="admin">Admin View</TabsTrigger>
          </TabsList>

          <TabsContent value="parent" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* CCTV Feed */}
              <div className="lg:col-span-2 bg-card border rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold flex items-center"><Camera className="w-5 h-5 mr-2" /> Campus CCTV (Demo)</h2>
                  <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full animate-pulse">LIVE</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[1,2,3,4,5,6].map(i => (
                    <div key={i} className="aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-lg relative overflow-hidden flex items-center justify-center border">
                      <div className="absolute inset-0 backdrop-blur-md bg-white/10"></div>
                      <Camera className="w-8 h-8 text-muted-foreground opacity-50 z-10" />
                      <div className="absolute bottom-2 left-2 text-[10px] text-muted-foreground z-10 bg-background/80 px-2 rounded">Cam {i}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                {/* Bus Tracking */}
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-bold flex items-center mb-4"><MapPin className="w-5 h-5 mr-2" /> Bus Tracking</h2>
                  <div className="h-48 bg-muted rounded-xl relative overflow-hidden flex items-center justify-center border">
                    <div className="w-3 h-3 bg-primary rounded-full animate-ping absolute"></div>
                    <span className="text-sm text-muted-foreground font-medium z-10 bg-background/80 px-3 py-1 rounded-full">Map Placeholder</span>
                  </div>
                  <div className="mt-4 text-sm">
                    <p className="font-bold">Route 4A</p>
                    <p className="text-muted-foreground">ETA: 10 mins</p>
                  </div>
                </div>

                {/* Notifications */}
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                  <h2 className="text-xl font-bold flex items-center mb-4"><Bell className="w-5 h-5 mr-2" /> Live Alerts</h2>
                  <div className="space-y-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="p-3 bg-muted/50 rounded-lg text-sm border">
                        <p className="font-bold">System Update</p>
                        <p className="text-muted-foreground text-xs">Routine maintenance scheduled.</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </TabsContent>

          <TabsContent value="admin">
             <div className="bg-destructive/10 border-destructive/20 border rounded-2xl p-8 text-center max-w-2xl mx-auto mt-12">
               <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
               <h2 className="text-2xl font-bold text-destructive mb-2">Emergency Alert System</h2>
               <p className="mb-6 text-sm text-destructive/80">Triggers campus-wide alarm and notifies all parents immediately.</p>
               <Button variant="destructive" size="lg" className="w-full sm:w-auto font-bold tracking-widest">SEND EMERGENCY ALERT</Button>
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}