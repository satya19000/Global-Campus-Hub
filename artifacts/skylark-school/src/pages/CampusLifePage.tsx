import { useState, useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, ZoomIn } from "lucide-react";

const facilities = [
  { title: "Modern Smart Classrooms", desc: "Interactive smart boards, AI-assisted tools, and ergonomic seating for optimized learning." },
  { title: "Olympic Sports Complex", desc: "Olympic-size swimming pool, indoor basketball courts, and a full-size synthetic turf field." },
  { title: "Library & Resource Centre", desc: "Over 50,000 volumes with dedicated digital research terminals and collaborative study zones." },
  { title: "Science & Research Labs", desc: "State-of-the-art chemistry, physics, and biology labs equipped for advanced experiments." },
  { title: "Robotics & Innovation Lab", desc: "Cutting-edge robotics equipment where students build, code, and compete internationally." },
  { title: "Performing Arts Auditorium", desc: "A 600-seat auditorium with professional-grade acoustics for concerts and theatre productions." },
  { title: "Multi-Cuisine Cafeteria", desc: "Nutritionist-designed menus with international cuisine options across dedicated dining zones." },
  { title: "Health & Wellness Centre", desc: "On-campus medical clinic, counselling services, and wellness programs for every student." },
];

const galleryItems = [
  { id: 1, label: "Campus Aerial View", color: "from-blue-900 to-blue-700", height: "h-64" },
  { id: 2, label: "Sports Complex", color: "from-indigo-800 to-blue-600", height: "h-80" },
  { id: 3, label: "Science Laboratory", color: "from-blue-800 to-indigo-700", height: "h-48" },
  { id: 4, label: "Main Library", color: "from-navy-900 to-blue-800", height: "h-72" },
  { id: 5, label: "Robotics Lab", color: "from-blue-700 to-cyan-600", height: "h-56" },
  { id: 6, label: "Grand Auditorium", color: "from-indigo-900 to-blue-800", height: "h-80" },
  { id: 7, label: "Swimming Pool", color: "from-cyan-700 to-blue-600", height: "h-48" },
  { id: 8, label: "Campus Gardens", color: "from-blue-800 to-teal-700", height: "h-64" },
  { id: 9, label: "Cafeteria", color: "from-indigo-700 to-blue-600", height: "h-56" },
  { id: 10, label: "Student Lounge", color: "from-blue-900 to-indigo-800", height: "h-72" },
  { id: 11, label: "Football Field", color: "from-blue-700 to-green-700", height: "h-48" },
  { id: 12, label: "Art Studio", color: "from-purple-800 to-blue-700", height: "h-60" },
];

export default function CampusLifePage() {
  const [lightboxItem, setLightboxItem] = useState<typeof galleryItems[0] | null>(null);

  useEffect(() => {
    setPageMeta({ title: "Campus Life — The Sky Lark School", description: "Explore life at The Sky Lark School — Olympic sports complex, robotics labs, performing arts auditorium, library, cafeteria, and a vibrant 40-acre campus." });
  }, []);

  return (
    <div className="pt-24 pb-16">

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold text-primary"
          >
            Campus Life
          </motion.h1>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-virtual-tour">
            Start Virtual Tour
          </Button>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground leading-relaxed mb-16 max-w-3xl"
        >
          Our campus is more than just buildings — it is a vibrant ecosystem designed to foster creativity, wellness, and collaboration at every stage of learning.
        </motion.p>

        {/* Masonry Gallery with Lightbox */}
        <section className="mb-20">
          <h2 className="text-3xl font-serif font-bold mb-8">Campus Gallery</h2>
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                className={`bg-gradient-to-br ${item.color} ${item.height} rounded-xl overflow-hidden relative group break-inside-avoid cursor-pointer`}
                onClick={() => setLightboxItem(item)}
                data-testid={`gallery-item-${item.id}`}
              >
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2">
                  <ZoomIn className="w-6 h-6 text-white" />
                  <span className="text-white font-semibold font-serif text-sm">View</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium text-sm">{item.label}</p>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightboxItem(null)}
              data-testid="gallery-lightbox"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative max-w-3xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute -top-12 right-0 text-white hover:text-accent transition-colors"
                  onClick={() => setLightboxItem(null)}
                  data-testid="button-close-lightbox"
                >
                  <X className="w-8 h-8" />
                </button>
                <div className={`w-full h-80 md:h-[500px] rounded-2xl bg-gradient-to-br ${lightboxItem.color} flex items-end`}>
                  <div className="w-full p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                    <h3 className="text-white text-2xl font-serif font-bold">{lightboxItem.label}</h3>
                    <p className="text-white/70 text-sm mt-1">The Sky Lark School Campus</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Facilities Grid */}
        <section>
          <h2 className="text-3xl font-serif font-bold mb-8">World-Class Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                className="bg-card border border-border/60 p-6 rounded-2xl hover:shadow-lg hover:border-accent/40 transition-all duration-300"
                data-testid={`facility-card-${i}`}
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <div className="w-4 h-4 bg-primary rounded-md" />
                </div>
                <h3 className="text-lg font-bold font-serif mb-2">{fac.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{fac.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
