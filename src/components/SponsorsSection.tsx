import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import octopusImage from "@/assets/octopus.png";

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 95%", "end 5%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 88,
    damping: 26,
    mass: 0.4,
  });

  const topOctopusX = useTransform(smoothProgress, [0, 1], [-18, 220]);
  const topOctopusY = useTransform(smoothProgress, [0, 1], [14, -180]);
  const topOctopusRotate = useTransform(smoothProgress, [0, 1], [-8, 14]);

  const bottomOctopusX = useTransform(smoothProgress, [0, 1], [20, -220]);
  const bottomOctopusY = useTransform(smoothProgress, [0, 1], [18, -220]);
  const bottomOctopusRotate = useTransform(smoothProgress, [0, 1], [8, -14]);

  return (
    <section ref={sectionRef} id="sponsors" className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-[#05020d] via-[#09051a] to-[#120724] text-white">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 50%, hsl(24 100% 50% / 0.04), transparent 70%)",
        }}
      />
      <div aria-hidden className="ocean-rays" />
      <div aria-hidden className="underwater-particles" />
      <div aria-hidden className="underwater-vignette" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--primary) / 0.18) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary) / 0.14) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-20 right-2 md:top-10 md:right-8 lg:top-14 lg:right-10 z-[6]"
        style={{ x: topOctopusX, y: topOctopusY, rotate: topOctopusRotate }}
      >
        <img
          src={octopusImage}
          alt=""
          className="w-28 md:w-44 lg:w-56 opacity-90 mix-blend-screen drop-shadow-[0_0_24px_hsl(272_95%_72%/0.55)]"
        />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-2 left-2 md:bottom-6 md:left-8 lg:bottom-10 lg:left-10 z-[6]"
        style={{ x: bottomOctopusX, y: bottomOctopusY, rotate: bottomOctopusRotate }}
      >
        <img
          src={octopusImage}
          alt=""
          className="w-24 md:w-40 lg:w-52 opacity-80 mix-blend-screen -scale-x-100 drop-shadow-[0_0_22px_hsl(272_95%_72%/0.52)]"
        />
      </motion.div>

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
                  className="relative overflow-hidden rounded-xl px-10 py-6 flex items-center justify-center border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl hover:border-primary/30 hover:shadow-[0_0_25px_hsl(263_90%_63%/0.1)] transition-all duration-300 min-w-[180px]"
                >
                  <div className="hex-glow-cluster" aria-hidden>
                    <span className="hex-cell hex-1" />
                    <span className="hex-cell hex-2 glow" />
                    <span className="hex-cell hex-3" />
                    <span className="hex-cell hex-4" />
                    <span className="hex-cell hex-5 glow" />
                    <span className="hex-cell hex-6" />
                  </div>
                  <span className="neon-bottom-glow" />
                  <span className="neon-sparks-bottom" />
                  <span className="relative z-10 text-xl font-display font-bold text-white">{name}</span>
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
