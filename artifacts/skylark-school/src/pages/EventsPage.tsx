import { useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock } from "lucide-react";

export default function EventsPage() {
  useEffect(() => {
    setPageMeta({ title: "Events — The Sky Lark School", description: "Stay up to date with The Sky Lark School's upcoming events — annual day, sports meets, science fairs, parent-teacher conferences, and more." });
  }, []);
  const events = [
    { title: "Annual Day Celebration", date: "October 15, 2023", time: "17:00 - 21:00", location: "Grand Auditorium", desc: "A spectacular evening of cultural performances by our students." },
    { title: "Inter-School Sports Meet", date: "November 02, 2023", time: "08:00 - 18:00", location: "Sports Complex", desc: "Athletes from across the city compete for glory." },
    { title: "Science & Tech Fair", date: "November 20, 2023", time: "09:00 - 15:00", location: "Innovation Labs", desc: "Showcasing student projects in STEM, Robotics, and AI." },
    { title: "Parent-Teacher Meet", date: "December 05, 2023", time: "10:00 - 14:00", location: "Main Campus", desc: "Term end academic review." },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-muted/10">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-primary mb-12"
        >
          Events
        </motion.h1>

        <div className="space-y-6">
          {events.map((evt, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              className="bg-card border p-6 rounded-2xl shadow-sm flex flex-col md:flex-row gap-6 hover:border-primary/30 transition-colors"
            >
              <div className="md:w-1/4">
                <div className="text-primary font-bold text-lg">{evt.date}</div>
                <div className="flex items-center text-sm text-muted-foreground mt-2"><Clock className="w-4 h-4 mr-2" /> {evt.time}</div>
                <div className="flex items-center text-sm text-muted-foreground mt-2"><MapPin className="w-4 h-4 mr-2" /> {evt.location}</div>
              </div>
              <div className="md:w-3/4 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6">
                <h3 className="text-2xl font-serif font-bold mb-2 text-foreground">{evt.title}</h3>
                <p className="text-muted-foreground">{evt.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}