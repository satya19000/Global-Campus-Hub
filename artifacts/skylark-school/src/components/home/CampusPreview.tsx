import { motion } from "framer-motion";
import { Link } from "wouter";
import { Play } from "lucide-react";

export function CampusPreview() {
  const images = [
    { src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Modern Library" },
    { src: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Science Labs" },
    { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Sports Complex" },
    { src: "https://images.unsplash.com/photo-1590402494587-44b71d7772f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Grand Auditorium" },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">A Campus Like No Other</h2>
          <p className="text-lg text-muted-foreground mb-8">
            State-of-the-art facilities designed to provide an inspiring environment for academic and personal growth.
          </p>
          <button className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/20">
            <Play className="h-4 w-4 mr-2" fill="currentColor" />
            Start 360° Virtual Tour
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[600px]">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden group cursor-pointer h-full"
          >
            <img src={images[0].src} alt={images[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="font-serif text-2xl font-bold">{images[0].title}</h3>
            </div>
          </motion.div>
          
          <div className="grid grid-rows-2 gap-4 h-full">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img src={images[1].src} alt={images[1].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-xl font-bold">{images[1].title}</h3>
              </div>
            </motion.div>
            
            <div className="grid grid-cols-2 gap-4">
              {images.slice(2).map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + (i * 0.2) }}
                  className="relative rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-serif text-lg font-bold">{img.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/campus-life" className="inline-block border-b-2 border-primary text-primary font-medium hover:text-primary/80 hover:border-primary/80 transition-colors pb-1">
            Explore All Facilities
          </Link>
        </div>
      </div>
    </section>
  );
}
