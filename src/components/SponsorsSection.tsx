import { motion } from "framer-motion";

const sponsorTiers = [
  {
    tier: "Alpha Sponsors",
    color: "text-primary",
    sponsors: ["Coming Soon"],
  },
  {
    tier: "Beta Sponsors",
    color: "text-accent",
    sponsors: ["Coming Soon", "Coming Soon", "Coming Soon"],
  },
  {
    tier: "Gamma Sponsors",
    color: "text-muted-foreground",
    sponsors: ["Coming Soon", "Coming Soon"],
  },
];

const SponsorsSection = () => {
  return (
    <section id="sponsors" className="relative py-24 px-4 overflow-hidden bg-[#050505] text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--primary) / 0.18) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary) / 0.14) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-3xl md:text-5xl font-display font-bold text-center mb-16"
      >
        <span className="text-gradient">Sponsors</span>
      </motion.h2>

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        {sponsorTiers.map((tier, ti) => (
          <motion.div
            key={tier.tier}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ti * 0.1 }}
          >
            <h3 className={`text-center font-display text-sm tracking-widest uppercase mb-6 ${tier.color}`}>
              {tier.tier}
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {tier.sponsors.map((name) => (
                <div
                  key={name}
                  className="rounded-xl px-10 py-6 flex items-center justify-center border border-white/15 bg-white/5 backdrop-blur-xl hover:border-primary/30 transition-colors min-w-[180px]"
                >
                  <span className="text-xl font-display font-bold text-white">{name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SponsorsSection;
