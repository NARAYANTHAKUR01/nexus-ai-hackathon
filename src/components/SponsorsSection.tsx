import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import octopusImage from "@/assets/octopus.png";
import devfolioLogo from "@/assets/Devfolio_Logo-White@2x.png";
import { useIsMobile } from "@/hooks/use-mobile";
import nfl_logo from "@/assets/logos/nfl.png"
type SponsorItem =
  | { type: "text"; label: string }
  | { type: "image"; src: string; alt: string; className?: string };

const sponsorTiers = [
  {
    tier: "Title Sponsors",
    color: "text-primary",
    sponsors: [
      { type: "text", label: "Coming Soon" },
      { type: "text", label: "Coming Soon" },
    ] as SponsorItem[],
  },
  {
    tier: "Gold Sponsors",
    color: "text-accent",
    sponsors: [
       { 
      type: "image", 
      src: nfl_logo,   
      alt: "NFL LOGO", 
      className: "" 
    },
      {
        type: "image",
        src: devfolioLogo,
        alt: "DEVFOLIO LOGO",
        className: "h-12 w-auto",
      },
     
      { type: "text", label: "Coming Soon" },
    ] as SponsorItem[],
  },
  {
    tier: "Silver Sponsors",
    color: "text-muted-foreground",
    sponsors: [
      { type: "text", label: "Coming Soon" },
      { type: "text", label: "Coming Soon" },
    ] as SponsorItem[],
  },
];

const SponsorsSection = () => {
  const isMobile = useIsMobile();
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
    <section
      ref={sectionRef}
      id="sponsors"
      className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-[#05020d] via-[#09051a] to-[#120724] text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, hsl(24 100% 50% / 0.04), transparent 70%)",
        }}
      />
      {!isMobile ? <div aria-hidden className="ocean-rays" /> : null}
      {!isMobile ? <div aria-hidden className="underwater-particles" /> : null}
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

      {!isMobile ? (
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
      ) : null}

      {!isMobile ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute bottom-2 left-2 md:bottom-6 md:left-8 lg:bottom-10 lg:left-10 z-[6]"
          style={{
            x: bottomOctopusX,
            y: bottomOctopusY,
            rotate: bottomOctopusRotate,
          }}
        >
          <img
            src={octopusImage}
            alt=""
            className="w-24 md:w-40 lg:w-52 opacity-80 mix-blend-screen -scale-x-100 drop-shadow-[0_0_22px_hsl(272_95%_72%/0.52)]"
          />
        </motion.div>
      ) : null}

      <h2 className="relative z-10 text-3xl md:text-5xl font-display font-bold text-center mb-16">
        <span className="text-gradient">Sponsors</span>
      </h2>

      <div className="relative z-10 max-w-5xl mx-auto space-y-12">
        {sponsorTiers.map((tier) => (
          <div key={tier.tier}>
            <h3
              className={`text-center font-display text-sm tracking-widest uppercase mb-6 ${tier.color}`}
            >
              {tier.tier}
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {(tier.tier === "Gold Sponsors" ? tier.sponsors.slice(0, 3) : tier.sponsors).map((sponsor, sponsorIndex) => (
                <div
                  key={`${tier.tier}-${sponsorIndex}`}
                  className="relative overflow-hidden rounded-xl w-[280px] h-[120px] px-6 py-6 flex items-center justify-center border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl hover:border-primary/30 hover:shadow-[0_0_25px_hsl(263_90%_63%/0.1)] transition-all duration-300"
                >
                  {!isMobile ? (
                    <div className="hex-glow-cluster" aria-hidden>
                      <span className="hex-cell hex-1" />
                      <span className="hex-cell hex-2 glow" />
                      <span className="hex-cell hex-3" />
                      <span className="hex-cell hex-4" />
                      <span className="hex-cell hex-5 glow" />
                      <span className="hex-cell hex-6" />
                    </div>
                  ) : null}
                  {!isMobile ? <span className="neon-bottom-glow" /> : null}
                  {!isMobile ? <span className="neon-sparks-bottom" /> : null}
                  {sponsor.type === "image" ? (
                    <img
                      src={sponsor.src}
                      alt={sponsor.alt}
                      className={`relative z-10 object-contain ${sponsor.className ?? "h-10 w-auto"}`}
                    />
                  ) : (
                    <span className="relative z-10 text-xl font-display font-bold text-white">
                      {sponsor.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SponsorsSection;
