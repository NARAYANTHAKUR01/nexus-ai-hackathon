import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";

const timelineItems = [
  {
    id: "01",
    title: "Registrations Open",
    duration: "MARCH 01, 2026 | 12:30 PM",
    description: "All Aboard! Save your spot at India's largest student-run hackathon.",
    top: "9%",
    align: "right",
  },
  {
    id: "02",
    title: "Registrations Closed",
    duration: "MARCH 31, 2026 | 12:30 PM",
    description: "All Aboard! Save your spot at India's largest student-run hackathon.",
    top: "28%",
    align: "left",
  },
  {
    id: "03",
    title: "Acceptance Mail Rollout",
    duration: "APRIL 02, 2026 | 12:30 AM",
    description: "The golden ticket arrives — keep an eye on your inbox.",
    top: "47%",
    align: "right",
  },
  {
    id: "04",
    title: "Team Arrival ",
    duration: "APRIL 10, 2026 | 09:00 AM - 06:00 PM",
    description: "Selected teams must confirm their arrival at the venue to secure participation in NEXUS.",
    top: "66%",
    align: "left",
  },
  {
    id: "05",
    title: "On-spot registration at venue",
    duration: "APRIL 17, 2026 | 09:00 AM",
    description: "Final check-in at the venue before kickoff. Carry your required documents and prepare for launch.",
    top: "84%",
    align: "right",
  },
] as const;

const markerStops = [0.1, 0.28, 0.47, 0.66, 0.84];

const TimelineSection = () => {
  const [isLightMode, setIsLightMode] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [pathLength, setPathLength] = useState(0);
  const [markerPoint, setMarkerPoint] = useState({ x: 180, y: 90 });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsLightMode(root.classList.contains("light"));
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 25%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.35,
  });

  useEffect(() => {
    const updatePathLength = () => {
      if (!pathRef.current) return;
      setPathLength(pathRef.current.getTotalLength());
    };

    updatePathLength();
    window.addEventListener("resize", updatePathLength);
    return () => window.removeEventListener("resize", updatePathLength);
  }, []);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!pathRef.current || pathLength === 0) return;

    const clamped = Math.min(Math.max(latest, 0), 1);
    const point = pathRef.current.getPointAtLength(pathLength * clamped);
    setMarkerPoint({ x: point.x, y: point.y });

    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    markerStops.forEach((stop, index) => {
      const distance = Math.abs(stop - clamped);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  });

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative py-24 px-4 overflow-hidden"
      style={{
        backgroundColor: isLightMode ? "#ffffff" : "#050505",
        color: isLightMode ? "#111111" : "#f5f5f5",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: isLightMode
            ? "radial-gradient(rgba(17, 17, 17, 0.1) 1px, transparent 1px)"
            : "radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
      />

      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-3xl md:text-5xl font-bold text-center text-primary mb-20"
      >
        Timeline
      </motion.h2>

      <div className="max-w-5xl mx-auto relative z-10 hidden md:block">
        <div className="relative h-[1560px]">
          <svg
            className="absolute left-0 top-0 h-full w-[360px]"
            viewBox="0 0 360 1560"
            fill="none"
            aria-hidden
          >
            <path
              d="M 92 54 C 36 210, 50 360, 154 490 C 268 632, 258 790, 136 930 C 66 1060, 80 1230, 165 1500"
              stroke={isLightMode ? "rgba(17,17,17,0.34)" : "rgba(255,255,255,0.23)"}
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <motion.path
              ref={pathRef}
              d="M 92 54 C 36 210, 50 360, 154 490 C 268 632, 258 790, 136 930 C 66 1060, 80 1230, 165 1500"
              stroke="#FF6A00"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          <motion.div
            className="absolute w-12 h-12 rounded-full bg-[#FF6A00] border-4"
            style={{
              left: markerPoint.x - 24,
              top: markerPoint.y - 24,
              borderColor: isLightMode ? "#ffffff" : "#050505",
            }}
          />

          {timelineItems.map((item, index) => {
            const isActive = activeIndex === index;
            const rightAligned = item.align === "right";

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="absolute"
                style={{ top: item.top, left: "50%", transform: "translateX(-50%)" }}
              >
                <div className={`relative flex items-start gap-6 ${rightAligned ? "flex-row" : "flex-row-reverse"}`}>
                  <div
                    className={`text-[6.2rem] lg:text-[6.8rem] leading-none font-display select-none ${
                      isActive ? "text-[#FF6A00]" : isLightMode ? "text-black/30" : "text-white/20"
                    }`}
                  >
                    {item.id}
                  </div>

                  <div
                    className={`w-[360px] lg:w-[420px] rounded-[18px] px-5 lg:px-6 py-5 lg:py-6 border transition-all duration-300 ${
                      isActive
                        ? "border-[#FF6A00]/65"
                        : isLightMode ? "border-black/15" : "border-white/10"
                    }`}
                    style={{
                      fontFamily: "Roboto, Inter, sans-serif",
                      backgroundColor: isLightMode ? "#ffffff" : "rgba(24,24,24,0.95)",
                      boxShadow: isLightMode
                        ? "0 16px 45px rgba(0,0,0,0.11)"
                        : "0 16px 45px rgba(0,0,0,0.35)",
                    }}
                  >
                    <h3 className={`text-[1.05rem] lg:text-[1.25rem] font-semibold tracking-tight leading-tight ${isActive ? "text-[#FF6A00]" : isLightMode ? "text-[#111111]" : "text-foreground"}`}>
                      {item.title}
                    </h3>
                    <div className={`mt-3 mb-3 border-t border-dashed ${isLightMode ? "border-black/20" : "border-white/20"}`} />
                    <p className={`text-[1rem] lg:text-[1.1rem] font-semibold ${isLightMode ? "text-[#111111]" : "text-foreground"}`}> {item.duration}</p>
                    <p className={`mt-2 text-sm lg:text-base leading-relaxed ${isLightMode ? "text-[#111111]/70" : "text-foreground/70"}`}>{item.description}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div className="max-w-xl mx-auto relative z-10 md:hidden">
        <div className="space-y-5">
          {timelineItems.map((item, index) => (
            <motion.div
              key={`mobile-${item.id}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`rounded-2xl p-5 ${isLightMode ? "bg-white border border-black/15 shadow-[0_12px_30px_rgba(0,0,0,0.12)]" : "bg-secondary border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"}`}
              style={{ fontFamily: "Roboto, Inter, sans-serif" }}
            >
              <div className="flex items-center gap-3">
                <span className="text-4xl font-display text-[#FF6A00] leading-none">{item.id}</span>
                <h3 className={`text-xl font-semibold ${isLightMode ? "text-[#111111]" : "text-foreground"}`}>{item.title}</h3>
              </div>
              <div className={`mt-3 mb-2 border-t border-dashed ${isLightMode ? "border-black/20" : "border-white/20"}`} />
              <p className={`text-base font-semibold ${isLightMode ? "text-[#111111]" : "text-foreground"}`}>Duration - {item.duration}</p>
              <p className={`mt-2 ${isLightMode ? "text-[#111111]/70" : "text-foreground/70"}`}>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
