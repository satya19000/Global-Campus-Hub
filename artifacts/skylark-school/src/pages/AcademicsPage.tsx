import { useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion } from "framer-motion";
import { BookOpen, BrainCircuit, Code, Microscope, Monitor, GraduationCap } from "lucide-react";

export default function AcademicsPage() {
  useEffect(() => {
    setPageMeta({ title: "Academics — The Sky Lark School", description: "Explore world-class academic programmes at The Sky Lark School — IB, Cambridge, CBSE, STEM, Robotics, AI, and IIT/NEET Foundation courses." });
  }, []);
  const programs = [
    { title: "Pre-Primary", icon: BookOpen, desc: "Foundational learning through play." },
    { title: "Primary", icon: GraduationCap, desc: "Building core competencies." },
    { title: "Secondary", icon: BookOpen, desc: "Rigorous academic preparation." },
    { title: "IIT/NEET Foundation", icon: Microscope, desc: "Early preparation for competitive exams." },
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-primary mb-8"
        >
          Academics
        </motion.h1>
        
        <p className="text-xl text-muted-foreground leading-relaxed mb-16 max-w-3xl">
          A comprehensive curriculum designed to challenge, inspire, and prepare students for a rapidly evolving world.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {programs.map((prog, i) => (
             <div key={i} className="p-8 border rounded-2xl bg-card shadow-sm">
                <prog.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-2xl font-serif font-bold mb-3">{prog.title}</h3>
                <p className="text-muted-foreground">{prog.desc}</p>
             </div>
          ))}
        </div>

        <h2 className="text-3xl font-serif font-bold mb-8 text-primary">Specialized Programs</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-primary text-primary-foreground p-8 rounded-2xl">
            <Monitor className="h-10 w-10 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-3">Digital Smart Classrooms</h3>
            <p className="text-primary-foreground/80">Fully equipped interactive panels.</p>
          </div>
          <div className="bg-secondary text-secondary-foreground p-8 rounded-2xl">
            <Code className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-3">STEM Education</h3>
            <p className="text-muted-foreground">Project-based learning approach.</p>
          </div>
          <div className="bg-accent text-accent-foreground p-8 rounded-2xl">
            <BrainCircuit className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-3">AI & Robotics Lab</h3>
            <p className="text-accent-foreground/80">Hands-on future tech skills.</p>
          </div>
        </div>
      </div>
    </div>
  );
}