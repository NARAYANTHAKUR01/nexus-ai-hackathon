import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import nexusLogo from "@/assets/nexus-logo.png";

const events = [
  { date: "March 1, 2026", title: "Registrations Open", desc: "Applications open on Devfolio" },
  { date: "March 25, 2026", title: "Acceptance Mail Rollout", desc: "Selected teams notified via email" },
  { date: "April 10, 2026", title: "Registration Closed", desc: "Last date to apply online" },
  { date: "April 17, 2026", title: "On-spot Registration", desc: "Final check-in at venue" },
];

const TimelineSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const logoY = useTransform(scrollYProgress, [0, 1], [0, 600]);

  return (
    <section id="timeline" className="py-24 px-4" ref={containerRef}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-bold text-center mb-20"
      >
        <span className="text-gradient">Timeline</span>
      </motion.h2>

      <div className="max-w-3xl mx-auto relative">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border" />

        {/* Scrolling logo */}
        <motion.div
          style={{ y: logoY }}
          className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center glow-orange"
        >
          <img src={nexusLogo} alt="Nexus" className="w-8 h-8 object-contain" />
        </motion.div>

        <div className="space-y-16">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative pl-16 md:pl-0 ${
                i % 2 === 0 ? "md:pr-[55%]" : "md:pl-[55%]"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-[18px] md:left-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full bg-primary glow-orange z-20" />

              <div className="glass rounded-xl p-6 hover:border-primary/30 transition-colors">
                <span className="text-xs font-display text-primary tracking-wider uppercase">{event.date}</span>
                <h3 className="text-lg font-bold text-foreground mt-1">{event.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{event.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
