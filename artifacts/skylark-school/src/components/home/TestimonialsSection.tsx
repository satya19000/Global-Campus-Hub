import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    text: "The dedication of the teachers and the world-class facilities have given our daughter the perfect environment to thrive. We couldn't be happier with our choice.",
    author: "Sarah & James Miller",
    role: "Parents of Grade 8 Student",
    category: "Parent",
  },
  {
    text: "Sky Lark prepared me not just for university, but for life. The emphasis on independent thinking and leadership skills gave me a massive head start.",
    author: "David Chen",
    role: "Alumni, Class of 2021 — Stanford University",
    category: "Alumni",
  },
  {
    text: "The STEM and Robotics programs are incredible. They don't just teach theory; we build real projects that solve real problems in our community.",
    author: "Aisha Sharma",
    role: "Grade 11 Student",
    category: "Student",
  },
  {
    text: "As a parent who researched over 15 international schools, Sky Lark stood apart in every dimension — curriculum, safety, faculty, and most importantly, care for each child.",
    author: "Raj & Meena Kapoor",
    role: "Parents of Grade 5 & Grade 9 Students",
    category: "Parent",
  },
  {
    text: "The AI and Digital Learning programmes set this school apart. My son came home and built his first app at age 12. That's the kind of future-ready education every parent wants.",
    author: "Thomas Wright",
    role: "Parent of Grade 7 Student",
    category: "Parent",
  },
  {
    text: "Winning the National Science Olympiad was a dream I didn't know I had until Sky Lark's teachers believed in me first. The mentorship here is unmatched.",
    author: "Kavya Nair",
    role: "Grade 12 Student — National Olympiad Winner",
    category: "Student",
  },
];

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Voices of Our Community</h2>
          <p className="text-lg text-muted-foreground">Hear from the families, students, and alumni who make The Sky Lark School exceptional.</p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef} data-testid="testimonials-carousel">
            <div className="flex gap-6 ml-0">
              {testimonials.map((test, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex-none w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-card border rounded-2xl p-8 shadow-sm relative"
                  data-testid={`testimonial-card-${i}`}
                >
                  <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/10" />
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-accent">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full">{test.category}</span>
                  </div>
                  <p className="text-foreground leading-relaxed mb-8 relative z-10 font-medium text-[15px]">
                    &ldquo;{test.text}&rdquo;
                  </p>
                  <div className="mt-auto flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold text-sm">{test.author.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-bold text-foreground text-sm">{test.author}</div>
                      <div className="text-xs text-muted-foreground">{test.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full w-10 h-10 border-border/60"
              aria-label="Previous testimonial"
              data-testid="button-testimonials-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`rounded-full transition-all duration-300 ${i === selectedIndex ? 'w-6 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-border hover:bg-muted-foreground/50'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  data-testid={`dot-testimonial-${i}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="rounded-full w-10 h-10 border-border/60"
              aria-label="Next testimonial"
              data-testid="button-testimonials-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
