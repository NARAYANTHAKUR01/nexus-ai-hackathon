import { motion } from "framer-motion";
import { Brain, Bot, Wifi, Shield, Leaf, Building, Banknote, Code } from "lucide-react";

const tracks = [
  { name: "Artificial Intelligence & Machine Learning", icon: Brain },
  { name: "Robotics & Automation", icon: Bot },
  { name: "Internet of Things (IoT)", icon: Wifi },
  { name: "Cyber Security & Blockchain", icon: Shield },
  { name: "Smart Agriculture & Healthcare", icon: Leaf },
  { name: "Smart Cities & Sustainability", icon: Building },
  { name: "FinTech & EdTech", icon: Banknote },
  { name: "Open Tech Domain", icon: Code },
];

const TracksSection = () => {
  const doubled = [...tracks, ...tracks];

  return (
    <section id="tracks" className="py-24 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-bold text-center mb-16"
      >
        <span className="text-gradient">Tracks</span>
      </motion.h2>

      {/* Row 1 */}
      <div className="mb-6 overflow-hidden">
        <div className="flex animate-scroll-left w-max gap-6">
          {doubled.map((track, i) => (
            <div
              key={`row1-${i}`}
              className="glass rounded-xl px-6 py-4 flex items-center gap-3 whitespace-nowrap hover:border-primary/40 transition-colors shrink-0"
            >
              <track.icon size={20} className="text-primary" />
              <span className="font-medium text-foreground">{track.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 reversed */}
      <div className="overflow-hidden">
        <div className="flex animate-scroll-left w-max gap-6" style={{ animationDirection: "reverse", animationDuration: "30s" }}>
          {doubled.map((track, i) => (
            <div
              key={`row2-${i}`}
              className="glass rounded-xl px-6 py-4 flex items-center gap-3 whitespace-nowrap hover:border-accent/40 transition-colors shrink-0"
            >
              <track.icon size={20} className="text-accent" />
              <span className="font-medium text-foreground">{track.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TracksSection;
