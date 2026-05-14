import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-primary text-primary-foreground overflow-hidden">
      {/* Animated gradient mesh & particles placeholder */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-foreground/10 via-primary to-primary z-0"></div>
      
      <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight"
        >
          Shaping Future<br/>Global Leaders
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto text-primary-foreground/80 font-light"
        >
          An ultra-premium international school for ambitious families who expect the very best.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Link href="/admissions" className="w-full sm:w-auto bg-accent text-accent-foreground px-8 py-4 rounded-md font-medium hover:bg-accent/90 transition-all text-center">
            Admissions Open
          </Link>
          <Link href="/campus-life" className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-md font-medium hover:bg-white/20 transition-all text-center">
            Book Campus Tour
          </Link>
          <Link href="/parent-portal" className="w-full sm:w-auto bg-transparent border border-white/40 text-white px-8 py-4 rounded-md font-medium hover:bg-white/10 transition-all text-center">
            Parent Login
          </Link>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 flex flex-col items-center animate-bounce"
      >
        <span className="text-xs tracking-widest uppercase mb-2">Scroll to discover</span>
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}
