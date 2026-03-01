import { motion } from "framer-motion";

const sponsorTiers = [
  {
    tier: "Alpha Sponsors",
    color: "text-primary",
    sponsors: ["Devfolio"],
  },
  {
    tier: "Beta Sponsors",
    color: "text-accent",
    sponsors: ["ETH India", "Pathway"],
  },
  {
    tier: "Gamma Sponsors",
    color: "text-muted-foreground",
    sponsors: ["Verbwire", "Lovable"],
  },
];

const SponsorsSection = () => {
  return (
    <section id="sponsors" className="py-24 px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-bold text-center mb-16"
      >
        <span className="text-gradient">Sponsors</span>
      </motion.h2>

      <div className="max-w-4xl mx-auto space-y-12">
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
                  className="glass rounded-xl px-10 py-6 flex items-center justify-center hover:border-primary/30 transition-colors min-w-[180px]"
                >
                  <span className="text-xl font-display font-bold text-foreground">{name}</span>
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
