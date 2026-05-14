import { motion } from "framer-motion";
import { Link } from "wouter";

export function CTABanner() {
  return (
    <section className="py-24 relative overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-accent/20 via-primary to-primary"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 md:p-20 text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Begin Your Journey</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
              Join a community of forward-thinkers, innovators, and leaders. Admissions are now open for the upcoming academic year.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/admissions" className="bg-accent text-accent-foreground px-8 py-4 rounded-md font-medium text-lg hover:bg-accent/90 transition-all hover:scale-105 shadow-xl shadow-accent/20">
                Apply Now
              </Link>
              <Link href="/contact" className="bg-transparent border border-white/30 text-white px-8 py-4 rounded-md font-medium text-lg hover:bg-white/10 transition-all">
                Contact Admissions
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
