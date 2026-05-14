import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, BrainCircuit, Code, Monitor, Microscope, GraduationCap } from "lucide-react";

export function AcademicsPreview() {
  const programs = [
    { title: "Pre-Primary", icon: BookOpen, desc: "Foundational learning through play." },
    { title: "Primary", icon: GraduationCap, desc: "Building core competencies." },
    { title: "Secondary", icon: BookOpen, desc: "Rigorous academic preparation." },
    { title: "IIT/NEET Foundation", icon: Microscope, desc: "Early preparation for competitive exams." },
    { title: "Digital Classrooms", icon: Monitor, desc: "Interactive smart learning." },
    { title: "STEM Education", icon: Code, desc: "Science, Technology, Engineering, Math." },
    { title: "Robotics Lab", icon: BrainCircuit, desc: "Hands-on robotics engineering." },
    { title: "AI Learning", icon: BrainCircuit, desc: "Future-ready AI curriculum." },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">World-Class Academics</h2>
            <p className="text-lg text-muted-foreground">A curriculum designed to challenge, inspire, and prepare students for a rapidly evolving world.</p>
          </div>
          <Link href="/academics" className="group flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
            View All Programmes 
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((prog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-xl hover:border-accent/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <prog.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif font-bold text-xl mb-2 text-foreground">{prog.title}</h3>
                <p className="text-muted-foreground text-sm">{prog.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
