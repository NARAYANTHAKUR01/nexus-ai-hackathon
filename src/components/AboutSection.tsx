import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, GraduationCap } from "lucide-react";

const participationCards = [
  {
    title: "For School Students",
    duration: 48,
    statLabel: "Total Reward Pool",
    rewardTarget: 10000,
    description:
      "Engage in an intense sprint of innovation. School students from across the nation compete to build scalable AI solutions for indigenous challenges.",
    icon: GraduationCap,
    accent: "from-primary/20 via-primary/10 to-transparent",
    iconTint: "text-primary",
    buttonLabel: "Register Now",
  },
  {
    title: "For College Students",
    duration: 72,
    statLabel: "Prize Distribution",
    rewardTarget: 100000,
    description:
      "A marathon of technical excellence. College participants can collaborate in teams to design ambitious AI systems with real-world impact.",
    icon: Building2,
    accent: "from-sky-400/20 via-sky-300/10 to-transparent",
    iconTint: "text-sky-300",
    buttonLabel: "Register Now",
  },
];

const formatRewardValue = (amount: number) => {
  if (amount >= 1000) {
    return `${Math.floor(amount / 1000)}k+`;
  }

  return `${amount}+`;
};

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [rewardValues, setRewardValues] = useState(() => participationCards.map(() => 0));

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const timers = participationCards.map((card, index) => {
      const duration = 1600 + index * 250;
      const steps = 48;
      let currentStep = 0;

      return window.setInterval(() => {
        currentStep += 1;

        const progress = Math.min(currentStep / steps, 1);
        const nextValue = Math.floor(card.rewardTarget * progress);

        setRewardValues((prev) => {
          const updated = [...prev];
          updated[index] = nextValue;
          return updated;
        });

        if (currentStep >= steps) {
          window.clearInterval(timers[index]);
        }
      }, duration / steps);
    });

    return () => {
      timers.forEach((timer) => window.clearInterval(timer));
    };
  }, [hasStarted]);

  return (
    <section ref={sectionRef} id="about" className="relative overflow-hidden bg-[#0a0a0a] px-4 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,105,36,0.12),transparent_28%),radial-gradient(circle_at_top_right,rgba(96,165,250,0.08),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-3xl flex-col items-center"
        >
          <h2 className="text-4xl text-center font-bold leading-tight md:text-6xl">
            About <span className="text-gradient">CodeSrijan</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base text-center leading-8 text-white/65 md:text-lg">
            CodeSrijan - National Hackathon on AI for Bharat. A premier competitive platform designed to architect the future of India through cutting-edge artificial intelligence, bringing together the brightest technical minds.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {participationCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-[#171717] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-80 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_30%,rgba(255,255,255,0.02))]" />
                <div className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-white/[0.02] blur-3xl" />

                <div className="relative z-10 flex min-h-[26rem] flex-col">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/20 ${card.iconTint}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-2xl font-semibold uppercase tracking-wide text-white/92">{card.title}</h3>
                  </div>

                  <div className="mt-12 grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.34em] text-white/35">Event Duration</p>
                      <div className="mt-3 flex items-end gap-2">
                        <span className="text-5xl font-semibold leading-none text-[#f7b2a0]">{card.duration}</span>
                        <span className="mb-1 text-xl font-semibold uppercase tracking-[0.2em] text-white/55">Hr</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.34em] text-white/35">{card.statLabel}</p>
                      <div className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-none text-white">
                        {formatRewardValue(rewardValues[index])}
                      </div>
                    </div>
                  </div>

                  <p className="mt-10 max-w-md text-sm leading-7 text-white/58 md:text-[15px]">{card.description}</p>

                  <div className="mt-auto pt-10">
                    <a
                      href="https://unstop.com/o/24iVkqg?utm_medium=Share&utm_source=online_coding_challenge&utm_campaign=Logged_out_user"
                      className="inline-flex items-center gap-3 rounded-xl bg-[#ff9b7a] px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#21130e] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {card.buttonLabel}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
