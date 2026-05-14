import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Globe, Lightbulb, Heart, Award } from "lucide-react";

const pillars = [
  {
    icon: Globe,
    title: "Global Mindset",
    desc: "We cultivate internationally-minded citizens who understand and respect diverse cultures, prepared to contribute to a better world.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Learning",
    desc: "Our curriculum integrates cutting-edge STEM, AI, and design thinking to equip students with skills for careers that don't yet exist.",
  },
  {
    icon: Heart,
    title: "Holistic Development",
    desc: "Academic excellence is one pillar. We equally develop character, emotional intelligence, physical wellness, and artistic expression.",
  },
  {
    icon: Award,
    title: "Excellence in All",
    desc: "Consistently ranked among the top international schools, our students go on to leading universities across six continents.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export function MissionVisionSection() {
  return (
    <section className="py-24 bg-background" id="about-preview">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold text-accent uppercase tracking-widest mb-4 block">Our Purpose</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-6">
              Mission &amp; Vision
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-lg font-bold font-serif mb-2 text-primary">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide a world-class, values-driven education that empowers every student to discover their unique potential, develop a love of learning, and become compassionate, responsible global citizens.
                </p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-bold font-serif mb-2 text-accent">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading international school that inspires a generation of ethical leaders, innovators, and change-makers who will shape a more just, sustainable, and prosperous world.
                </p>
              </div>
            </div>
            <div className="mt-8">
              <Link href="/about">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-learn-more-about">
                  Learn Our Story
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Founded", value: "1998", sub: "25+ years of excellence" },
                { label: "Nationalities", value: "45+", sub: "Truly international" },
                { label: "Graduates", value: "12,000+", sub: "Alumni worldwide" },
                { label: "University Admits", value: "98%", sub: "Top-100 universities" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="bg-primary/5 border border-primary/15 rounded-2xl p-6 text-center hover:bg-primary/10 transition-colors"
                  data-testid={`mission-stat-${i}`}
                >
                  <div className="text-3xl font-serif font-bold text-primary mb-1">{stat.value}</div>
                  <div className="font-semibold text-sm text-foreground">{stat.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
            {/* Decorative */}
            <div className="absolute -z-10 -top-8 -right-8 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute -z-10 -bottom-8 -left-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
          </motion.div>
        </div>

        {/* Four pillars */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                variants={item}
                className="bg-card border border-border/60 rounded-2xl p-6 hover:shadow-md hover:border-primary/30 transition-all duration-300 group"
                data-testid={`pillar-card-${i}`}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">{pillar.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
