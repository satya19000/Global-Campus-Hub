import { motion } from "framer-motion";

export default function GalleryPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold text-primary mb-12 text-center"
        >
          Gallery
        </motion.h1>

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {/* Placeholders for masonry gallery */}
          {[1,2,3,4,5,6,7,8,9,10,11,12].map((i) => (
             <div key={i} className="bg-muted rounded-xl overflow-hidden relative group break-inside-avoid">
               <div className={`w-full ${i % 3 === 0 ? 'h-64' : i % 2 === 0 ? 'h-80' : 'h-48'} bg-primary/5 flex items-center justify-center text-muted-foreground/50 border border-primary/10`}>
                 Photo {i}
               </div>
               <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white font-bold font-serif">View</span>
               </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}