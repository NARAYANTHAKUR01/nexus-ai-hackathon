import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const people = [
  { name: "Dr. Ananya Sharma", role: "AI Researcher, IIT Delhi", img: "https://i.pravatar.cc/300?img=1" },
  { name: "Rahul Verma", role: "CTO, TechBharat", img: "https://i.pravatar.cc/300?img=3" },
  { name: "Priya Gupta", role: "ML Engineer, Google", img: "https://i.pravatar.cc/300?img=5" },
  { name: "Vikram Singh", role: "Blockchain Expert", img: "https://i.pravatar.cc/300?img=7" },
  { name: "Neha Joshi", role: "IoT Lead, Bosch", img: "https://i.pravatar.cc/300?img=9" },
  { name: "Aditya Kumar", role: "Startup Mentor", img: "https://i.pravatar.cc/300?img=11" },
];

const SpeakersSection = () => {
  return (
    <section id="speakers" className="py-24 px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-bold text-center mb-16"
      >
        Speakers & <span className="text-gradient">Mentors</span>
      </motion.h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6">
        {people.map((person, i) => (
          <motion.div
            key={person.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-5 text-center group hover:border-primary/30 transition-colors"
          >
            <img
              src={person.img}
              alt={person.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-border group-hover:border-primary transition-colors"
            />
            <h3 className="font-semibold text-foreground">{person.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{person.role}</p>
            <a href="#" className="inline-flex items-center gap-1 text-primary hover:text-accent transition-colors text-sm">
              <Linkedin size={14} /> LinkedIn
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SpeakersSection;
