import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Lightbulb, Clock } from "lucide-react";

const stats = [
  { icon: Trophy, label: "Total Prize Pool", value: "₹1,00,000+" },
  { icon: Lightbulb, label: "Total Themes", value: "10+" },
  { icon: Clock, label: "Duration", value: "72 hrs" },
];

const formatIndianAmount = (amount: number) => `₹${amount.toLocaleString("en-IN")}+`;

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [startPrizeAnimation, setStartPrizeAnimation] = useState(false);
  const [prizeAmount, setPrizeAmount] = useState(10000);
  const [themesCount, setThemesCount] = useState(0);
  const [durationHours, setDurationHours] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartPrizeAnimation(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startPrizeAnimation) return;

    let amount = 10000;
    setPrizeAmount(amount);

    const firstPhase = window.setInterval(() => {
      if (amount < 99000) {
        amount += 1000;
        setPrizeAmount(amount);
        return;
      }

      window.clearInterval(firstPhase);
      amount = 99980;
      setPrizeAmount(amount);

      const secondPhase = window.setInterval(() => {
        if (amount < 100000) {
          amount += 1;
          setPrizeAmount(amount);
          return;
        }

        window.clearInterval(secondPhase);
      }, 12);
    }, 45);

    return () => window.clearInterval(firstPhase);
  }, [startPrizeAnimation]);

  useEffect(() => {
    if (!startPrizeAnimation) return;

    let themes = 0;
    setThemesCount(themes);

    const themesTimer = window.setInterval(() => {
      if (themes < 10) {
        themes += 1;
        setThemesCount(themes);
        return;
      }

      window.clearInterval(themesTimer);
    }, 90);

    let duration = 0;
    setDurationHours(duration);

    const durationFastTimer = window.setInterval(() => {
      if (duration < 40) {
        duration += 10;
        setDurationHours(duration);
        return;
      }

      window.clearInterval(durationFastTimer);

      const durationSlowTimer = window.setInterval(() => {
        if (duration < 72) {
          duration += 1;
          setDurationHours(duration);
          return;
        }

        window.clearInterval(durationSlowTimer);
      }, 28);
    }, 100);

    return () => {
      window.clearInterval(themesTimer);
      window.clearInterval(durationFastTimer);
    };
  }, [startPrizeAnimation]);

  return (
    <section ref={sectionRef} id="about" className="relative py-24 px-4 overflow-hidden bg-[#050505] text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--primary) / 0.25) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary) / 0.22) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-display font-bold text-center mb-16"
        >
          About <span className="text-gradient">Code Catalyst</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-white/75 leading-relaxed">
              <span className="text-white font-semibold">Code Catalyst - National Hackathon on AI for Bharat</span>, a 72-hour hackathon conducted by the{" "}
              <span className="text-primary font-semibold">Development & Innovation Center</span> at Jaypee University of Engineering & Technology, Guna.
              Bring your innovative ideas, collaborate with brilliant minds, and build solutions that can transform India.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative overflow-hidden rounded-2xl px-7 py-8 border border-white/15 bg-white/5 backdrop-blur-xl hover:border-primary/40 transition-colors"
              >
                
                <div className="flex items-center justify-between gap-6 w-full">
                  <div className="flex items-center gap-3 md:gap-4 min-w-0">
                    <div className="h-10 w-10 md:h-12 md:w-12 shrink-0 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-primary">
                      <stat.icon size={20} className="md:h-6 md:w-6" />
                    </div>
                    <p className="text-lg md:text-2xl text-white/65 font-medium">{stat.label}</p>
                  </div>
                  <p className="text-2xl md:text-4xl font-display font-bold text-primary whitespace-nowrap">
                    {stat.label === "Total Prize Pool"
                      ? formatIndianAmount(prizeAmount)
                      : stat.label === "Total Themes"
                        ? `${themesCount}+`
                        : stat.label === "Duration"
                          ? `${durationHours} hrs`
                          : stat.value}
                  </p>
                </div>
                {stat.label === "Duration" && (
                  <>
                    <div className="hex-glow-cluster hex-about-boost" aria-hidden>
                      <span className="hex-cell hex-1 glow" />
                      <span className="hex-cell hex-2 glow" />
                      <span className="hex-cell hex-3 glow" />
                      <span className="hex-cell hex-4" />
                      <span className="hex-cell hex-5" />
                      <span className="hex-cell hex-6 glow" />
                    </div>
                    <span className="neon-bottom-glow" />
                    <span className="neon-sparks-bottom" />
                  </>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
