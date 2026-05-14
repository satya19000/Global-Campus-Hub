import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      text: "The dedication of the teachers and the world-class facilities have given our daughter the perfect environment to thrive. We couldn't be happier with our choice.",
      author: "Sarah & James Miller",
      role: "Parents of Grade 8 Student",
    },
    {
      text: "Sky Lark prepared me not just for university, but for life. The emphasis on independent thinking and leadership skills gave me a massive head start.",
      author: "David Chen",
      role: "Alumni, Class of 2021 (Stanford University)",
    },
    {
      text: "The STEM and Robotics programs are incredible. They don't just teach theory; we build real projects that solve real problems.",
      author: "Aisha Sharma",
      role: "Grade 11 Student",
    }
  ];

  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Voices of Our Community</h2>
          <p className="text-lg text-muted-foreground">Hear from the people who make The Sky Lark School special.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-card border rounded-2xl p-8 shadow-sm relative"
            >
              <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/10" />
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-8 relative z-10 font-medium">
                "{test.text}"
              </p>
              <div className="mt-auto">
                <div className="font-bold text-foreground">{test.author}</div>
                <div className="text-sm text-muted-foreground">{test.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
