import { useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function CareersPage() {
  useEffect(() => {
    setPageMeta({ title: "Careers — The Sky Lark School", description: "Join The Sky Lark School team. Explore open positions for teachers, administrators, and support staff at our world-class international school." });
  }, []);
  const jobs = [
    { title: "Senior Mathematics Teacher", type: "Full Time", exp: "5+ Years", dept: "Academic" },
    { title: "Robotics Instructor", type: "Full Time", exp: "3+ Years", dept: "STEM" },
    { title: "Admissions Counselor", type: "Full Time", exp: "2+ Years", dept: "Administration" },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6"
        >
          Careers
        </motion.h1>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl">Join our team of passionate educators and professionals dedicated to shaping the future.</p>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <div key={i} className="bg-card border p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow">
              <div>
                <h3 className="text-xl font-bold font-serif mb-2">{job.title}</h3>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">{job.dept}</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full">{job.type}</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full">{job.exp}</span>
                </div>
              </div>
              <Button className="bg-primary text-primary-foreground">Apply Now</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}