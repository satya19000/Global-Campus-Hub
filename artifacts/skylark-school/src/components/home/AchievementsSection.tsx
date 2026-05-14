import { motion } from "framer-motion";
import { Trophy, Medal, Award, Star } from "lucide-react";

export function AchievementsSection() {
  const achievements = [
    { title: "National Olympiad Winners", desc: "15 Gold Medals in 2023", icon: Medal },
    { title: "CBSE Toppers", desc: "Highest District Average", icon: Trophy },
    { title: "International Sports", desc: "Champions in Swimming", icon: Award },
    { title: "Best School Award", desc: "Education Excellence 2023", icon: Star },
  ];

  return (
    <section className="py-24 bg-primary text-primary-foreground relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-accent mb-4">Celebrating Excellence</h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Our students consistently demonstrate outstanding performance across academics, sports, and co-curricular activities on global platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-primary-foreground/5 border border-accent/20 rounded-xl p-8 text-center backdrop-blur-sm hover:bg-primary-foreground/10 hover:border-accent/50 transition-all duration-300"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                <item.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif font-bold text-xl mb-2 text-white">{item.title}</h3>
              <p className="text-accent/80 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
