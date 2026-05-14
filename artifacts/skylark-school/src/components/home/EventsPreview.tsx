import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

export function EventsPreview() {
  const events = [
    { date: "Oct 15", month: "2023", title: "Annual Day Celebration", time: "17:00 - 21:00", location: "Grand Auditorium" },
    { date: "Nov 02", month: "2023", title: "Inter-School Sports Meet", time: "08:00 - 18:00", location: "Sports Complex" },
    { date: "Nov 20", month: "2023", title: "Science & Tech Fair", time: "09:00 - 15:00", location: "Innovation Labs" },
    { date: "Dec 10", month: "2023", title: "Cultural Festival", time: "10:00 - 20:00", location: "Open Air Theatre" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Upcoming Events</h2>
            <p className="text-lg text-muted-foreground">Stay updated with the vibrant life at The Sky Lark School.</p>
          </div>
          <Link href="/events" className="group flex items-center bg-secondary text-secondary-foreground px-6 py-2 rounded-full font-medium hover:bg-secondary/80 transition-colors">
            All Events 
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="space-y-4">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col md:flex-row items-center gap-6 bg-card border rounded-2xl p-6 hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group"
            >
              <div className="flex-shrink-0 w-24 h-24 bg-primary/5 rounded-xl flex flex-col items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <span className="text-sm font-semibold uppercase">{event.month}</span>
                <span className="text-2xl font-bold font-serif">{event.date.split(" ")[1]}</span>
              </div>
              
              <div className="flex-grow text-center md:text-left">
                <h3 className="font-serif font-bold text-2xl text-foreground mb-2 group-hover:text-primary transition-colors">{event.title}</h3>
                <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {event.time}
                  </div>
                  <div className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/30"></div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    {event.location}
                  </div>
                </div>
              </div>
              
              <div className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full border items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-colors">
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
