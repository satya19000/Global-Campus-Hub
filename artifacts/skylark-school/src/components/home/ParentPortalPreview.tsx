import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calendar, Book, GraduationCap, CreditCard, Bell, Lock } from "lucide-react";

const features = [
  { icon: Calendar, label: "Attendance", desc: "Real-time daily attendance with monthly calendar view", color: "text-blue-500 bg-blue-50 dark:bg-blue-950/40" },
  { icon: Book, label: "Homework", desc: "Assignment tracker with deadlines and submission status", color: "text-amber-500 bg-amber-50 dark:bg-amber-950/40" },
  { icon: GraduationCap, label: "Exam Results", desc: "Term-wise marks and grade progression reports", color: "text-green-500 bg-green-50 dark:bg-green-950/40" },
  { icon: CreditCard, label: "Fee Payments", desc: "Online fee payments with instant receipt generation", color: "text-purple-500 bg-purple-50 dark:bg-purple-950/40" },
  { icon: Bell, label: "Circulars", desc: "School notices, holiday announcements, and event alerts", color: "text-red-500 bg-red-50 dark:bg-red-950/40" },
  { icon: Lock, label: "Secure Access", desc: "Role-based login with encrypted session management", color: "text-slate-500 bg-slate-50 dark:bg-slate-950/40" },
];

export function ParentPortalPreview() {
  return (
    <section className="py-24 bg-muted/30" id="parent-portal-preview">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Feature list */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold text-accent uppercase tracking-widest mb-4 block">For Parents</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
              Parent Portal
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Stay connected with your child's academic journey through our comprehensive portal — accessible 24/7 from any device.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    className="flex items-start gap-3 p-4 bg-card border border-border/50 rounded-xl hover:border-primary/30 hover:shadow-sm transition-all"
                    data-testid={`portal-preview-feature-${i}`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${feat.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{feat.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{feat.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/parent-portal">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-parent-portal-cta">
                  Access Parent Portal
                </Button>
              </Link>
              <Link href="/smart-campus">
                <Button variant="outline" data-testid="button-smart-campus-cta">
                  Explore Smart Campus
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right: Mock portal dashboard preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="bg-card border rounded-2xl shadow-xl overflow-hidden">
              {/* Mock top bar */}
              <div className="bg-primary px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-primary-foreground font-serif font-bold">Welcome, Parent</p>
                  <p className="text-primary-foreground/70 text-xs">Aryan Miller · Grade 8A</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">P</div>
              </div>

              {/* Mini stats row */}
              <div className="grid grid-cols-3 border-b">
                {[
                  { label: "Attendance", value: "95%", color: "text-green-600" },
                  { label: "Homework", value: "3 due", color: "text-amber-600" },
                  { label: "Fee Due", value: "$4,500", color: "text-red-500" },
                ].map((s, i) => (
                  <div key={i} className="p-4 text-center border-r last:border-0">
                    <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Results preview */}
              <div className="p-6">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-4">Latest Exam Results</p>
                <div className="space-y-3">
                  {[
                    { subject: "Mathematics", score: 94 },
                    { subject: "Science", score: 88 },
                    { subject: "English", score: 91 },
                  ].map((r, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{r.subject}</span>
                        <span className="font-bold text-primary">{r.score}/100</span>
                      </div>
                      <div className="w-full h-1.5 bg-muted rounded-full">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${r.score}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/15 text-xs text-center text-muted-foreground">
                  <Lock className="w-3 h-3 inline mr-1" />
                  Full access available after login
                </div>
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-40 h-40 bg-primary/8 rounded-full blur-3xl" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
