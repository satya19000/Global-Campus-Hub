import { useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion } from "framer-motion";

export default function AboutPage() {
  useEffect(() => {
    setPageMeta({ title: "About Us — The Sky Lark School", description: "Learn about The Sky Lark School's history, leadership, mission, vision, and international accreditations including IB, Cambridge and CBSE." });
  }, []);

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-primary mb-8"
        >
          About Us
        </motion.h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-xl text-muted-foreground leading-relaxed">
            The Sky Lark School was founded with a singular vision: to create a nurturing environment where students are empowered to become global leaders.
          </p>
          
          <h2 className="font-serif text-3xl mt-12 mb-6">Our Philosophy</h2>
          <p>
            We believe that education goes beyond textbooks. It's about character building, fostering curiosity, and developing resilience.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16 not-prose">
            {['IB World School', 'Cambridge Assessment', 'CBSE Affiliated'].map((cert, i) => (
              <div key={i} className="bg-card border rounded-xl p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center text-primary font-bold">
                  {cert[0]}
                </div>
                <h3 className="font-bold">{cert}</h3>
              </div>
            ))}
          </div>

          <h2 className="font-serif text-3xl mt-12 mb-6">Leadership</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 not-prose">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border rounded-xl overflow-hidden group">
                <div className="h-64 bg-muted w-full relative">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">Photo</div>
                </div>
                <div className="p-4 bg-card">
                  <h4 className="font-bold text-lg">Dr. Jane Doe</h4>
                  <p className="text-sm text-primary">Principal</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}