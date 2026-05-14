import { useState, useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All", "Academics", "Sports", "Arts", "Events", "Campus", "Technology"];

const galleryItems = [
  { id: 1, label: "Annual Science Fair", category: "Academics", color: "from-blue-800 to-blue-600", height: "h-64", desc: "Students presenting breakthrough research projects" },
  { id: 2, label: "Football Championship", category: "Sports", color: "from-green-700 to-blue-700", height: "h-80" , desc: "Inter-school football final at the Sky Lark sports complex" },
  { id: 3, label: "Robotics Lab", category: "Technology", color: "from-indigo-800 to-blue-700", height: "h-48", desc: "Students building autonomous robots for national competition" },
  { id: 4, label: "Annual Concert", category: "Arts", color: "from-purple-800 to-indigo-700", height: "h-72", desc: "The Sky Lark Performing Arts Orchestra's annual showcase" },
  { id: 5, label: "Graduation Ceremony", category: "Events", color: "from-navy-900 to-blue-800", height: "h-56", desc: "Class of 2025 commencement and award ceremony" },
  { id: 6, label: "Swimming Gala", category: "Sports", color: "from-cyan-700 to-blue-600", height: "h-80", desc: "Inter-house swimming competition at the Olympic pool" },
  { id: 7, label: "Campus Library", category: "Campus", color: "from-blue-900 to-indigo-800", height: "h-48", desc: "Students in the award-winning digital library" },
  { id: 8, label: "International Food Fair", category: "Events", color: "from-orange-700 to-blue-700", height: "h-64", desc: "Cultural exchange event celebrating 45 nationalities" },
  { id: 9, label: "AI Workshop", category: "Technology", color: "from-teal-700 to-blue-600", height: "h-56", desc: "Grade 10 students exploring machine learning projects" },
  { id: 10, label: "Art Exhibition", category: "Arts", color: "from-rose-700 to-purple-700", height: "h-72", desc: "Annual student art showcase featuring 200+ original works" },
  { id: 11, label: "Campus Aerial View", category: "Campus", color: "from-blue-700 to-sky-500", height: "h-48", desc: "Bird's-eye view of the 40-acre Sky Lark campus" },
  { id: 12, label: "Basketball Finals", category: "Sports", color: "from-amber-700 to-orange-600", height: "h-60", desc: "Edge-of-the-seat regional basketball championship" },
  { id: 13, label: "Chemistry Lab", category: "Academics", color: "from-blue-800 to-teal-700", height: "h-48", desc: "Grade 11 students conducting titration experiments" },
  { id: 14, label: "Drama Production", category: "Arts", color: "from-purple-900 to-pink-700", height: "h-72", desc: "Shakespeare's Hamlet performed by Grade 12 students" },
  { id: 15, label: "MUN Conference", category: "Events", color: "from-indigo-900 to-blue-700", height: "h-56", desc: "Model United Nations hosted at Sky Lark, 600+ delegates" },
  { id: 16, label: "Green Campus Drive", category: "Campus", color: "from-green-800 to-teal-600", height: "h-64", desc: "Students planting 500 trees as part of the EcoSky initiative" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All" ? galleryItems : galleryItems.filter(i => i.category === activeCategory);

  const openLightbox = (id: number) => {
    const idx = filtered.findIndex(i => i.id === id);
    setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const prevItem = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const nextItem = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  useEffect(() => {
    setPageMeta({ title: "Gallery — The Sky Lark School", description: "Browse The Sky Lark School photo gallery — academic events, sports championships, arts performances, robotics competitions, and vibrant campus life." });
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowLeft") prevItem();
      if (e.key === "ArrowRight") nextItem();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, filtered.length]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6 text-center"
        >
          Gallery
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center text-muted-foreground text-lg mb-10"
        >
          A window into life at The Sky Lark School.
        </motion.p>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={activeCategory === cat ? "bg-primary text-primary-foreground" : "border-border/60"}
              data-testid={`filter-${cat.toLowerCase()}`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4" data-testid="gallery-grid">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className={`bg-gradient-to-br ${item.color} ${item.height} rounded-xl overflow-hidden relative group break-inside-avoid cursor-pointer`}
              onClick={() => openLightbox(item.id)}
              data-testid={`gallery-item-${item.id}`}
            >
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-2 p-4">
                <ZoomIn className="w-7 h-7 text-white" />
                <p className="text-white text-xs text-center font-medium">{item.desc}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-medium text-sm">{item.label}</p>
                <p className="text-white/60 text-xs">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-muted-foreground">No photos in this category yet.</div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
            data-testid="gallery-lightbox"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="relative max-w-3xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                className="absolute -top-14 right-0 text-white/70 hover:text-white transition-colors p-2"
                onClick={closeLightbox}
                data-testid="button-close-lightbox"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Counter */}
              <div className="absolute -top-14 left-0 text-white/60 text-sm font-mono">
                {(lightboxIndex ?? 0) + 1} / {filtered.length}
              </div>

              {/* Main image */}
              <div className={`w-full h-72 md:h-[480px] rounded-2xl bg-gradient-to-br ${currentItem.color} flex items-end`}>
                <div className="w-full p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                  <h3 className="text-white text-2xl font-serif font-bold">{currentItem.label}</h3>
                  <p className="text-white/70 text-sm mt-1">{currentItem.desc}</p>
                  <span className="inline-block mt-2 text-xs text-accent bg-accent/20 px-2 py-0.5 rounded-full">{currentItem.category}</span>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <Button variant="outline" onClick={prevItem} className="border-white/20 text-white bg-white/10 hover:bg-white/20 gap-2" data-testid="button-lightbox-prev">
                  <ChevronLeft className="w-5 h-5" /> Previous
                </Button>
                <div className="flex gap-1">
                  {filtered.slice(0, 5).map((_, i) => (
                    <button
                      key={i}
                      className={`w-2 h-2 rounded-full transition-all ${i === (lightboxIndex ?? 0) ? 'bg-accent w-4' : 'bg-white/30'}`}
                      onClick={() => setLightboxIndex(i)}
                    />
                  ))}
                  {filtered.length > 5 && <span className="text-white/40 text-xs ml-1">...</span>}
                </div>
                <Button variant="outline" onClick={nextItem} className="border-white/20 text-white bg-white/10 hover:bg-white/20 gap-2" data-testid="button-lightbox-next">
                  Next <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
