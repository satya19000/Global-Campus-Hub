import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Book, GraduationCap, CreditCard, MessageSquare, FileText } from "lucide-react";

export default function ParentPortalPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    document.title = isAuthenticated
      ? "Parent Portal — The Sky Lark School"
      : "Login — Parent Portal — The Sky Lark School";
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border shadow-xl rounded-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-bold text-primary mb-2">Parent Portal</h1>
            <p className="text-sm text-muted-foreground">Access your child's academic records.</p>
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
          <div>
            <h1 className="text-4xl font-serif font-bold text-primary">Welcome, Parent</h1>
            <p className="text-muted-foreground mt-1">Student: <span className="font-bold text-foreground">Aryan Miller (Grade 8)</span></p>
          </div>
          <Button variant="outline" onClick={() => setIsAuthenticated(false)}>Logout</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Attendance */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm">
             <div className="flex items-center mb-4">
               <Calendar className="w-5 h-5 mr-2 text-primary" />
               <h2 className="text-xl font-bold">Attendance</h2>
             </div>
             <div className="text-4xl font-bold text-primary mb-2">95%</div>
             <p className="text-sm text-muted-foreground">Present: 42 days | Absent: 2 days</p>
          </div>

          {/* Fees */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm">
             <div className="flex items-center mb-4">
               <CreditCard className="w-5 h-5 mr-2 text-accent" />
               <h2 className="text-xl font-bold">Fees Due</h2>
             </div>
             <div className="text-4xl font-bold text-foreground mb-4">$4,500</div>
             <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Pay Now</Button>
          </div>

          {/* Communication */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm">
             <div className="flex items-center mb-4">
               <MessageSquare className="w-5 h-5 mr-2 text-primary" />
               <h2 className="text-xl font-bold">Messages</h2>
             </div>
             <div className="space-y-3">
               <div className="p-3 bg-muted/50 rounded-lg text-sm border">
                 <p className="font-bold">Math Teacher</p>
                 <p className="text-muted-foreground text-xs truncate">Aryan is doing exceptionally well...</p>
               </div>
             </div>
          </div>

          {/* Homework */}
          <div className="lg:col-span-2 bg-card border rounded-2xl p-6 shadow-sm">
             <div className="flex items-center mb-6">
               <Book className="w-5 h-5 mr-2 text-primary" />
               <h2 className="text-xl font-bold">Homework & Assignments</h2>
             </div>
             <div className="space-y-3">
               {[1,2,3].map(i => (
                 <div key={i} className="flex justify-between items-center p-3 border-b last:border-0">
                   <div>
                     <p className="font-bold text-sm">Science Project: Eco-systems</p>
                     <p className="text-xs text-muted-foreground">Due: Tomorrow</p>
                   </div>
                   <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded">Pending</span>
                 </div>
               ))}
             </div>
          </div>

          {/* Exam Results */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm">
             <div className="flex items-center mb-6">
               <GraduationCap className="w-5 h-5 mr-2 text-primary" />
               <h2 className="text-xl font-bold">Latest Results</h2>
             </div>
             <div className="space-y-3 text-sm">
               <div className="flex justify-between border-b pb-2"><span className="font-medium">Mathematics</span><span className="font-bold text-primary">94/100</span></div>
               <div className="flex justify-between border-b pb-2"><span className="font-medium">Science</span><span className="font-bold text-primary">88/100</span></div>
               <div className="flex justify-between border-b pb-2"><span className="font-medium">English</span><span className="font-bold text-primary">91/100</span></div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}