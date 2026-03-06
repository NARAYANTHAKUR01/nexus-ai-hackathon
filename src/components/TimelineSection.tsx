import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";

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
    top: "29%",
    align: "left",
  },
  {
    id: "03",
    title: "Acceptance Mail Rollout",
    duration: "APRIL 02, 2026 | 12:30 AM",
    description: "The golden ticket arrives — keep an eye on your inbox.",
    top: "50%",
    align: "right",
  },
  {
    id: "04",
    title: "Team Arrival ",
    duration: "APRIL 10, 2026 | 09:00 AM - 06:00 PM",
    description: "Selected teams must confirm their arrival at the venue to secure participation in NEXUS.",
    top: "72%",
    align: "left",
  },
  {
    id: "05",
    title: "On-spot registration at venue",
    duration: "APRIL 17, 2026 | 09:00 AM",
    description: "Final check-in at the venue before kickoff. Carry your required documents and prepare for launch.",
    top: "94%",
    align: "right",
  },
] as const;

const markerStops = [0.08, 0.295, 0.51, 0.735, 0.96];
const timelinePathD = "M 430 50 C 430 240, 570 340, 570 530 C 570 700, 430 760, 430 920 C 430 1080, 570 1160, 570 1325 C 570 1500, 430 1580, 430 1730";
const timelinePreviewImages = [
  "https://www.juet.ac.in/images/home-facilities-3.png",
  "https://www.juet.ac.in/images/home-facilities-4.png",
  "https://www.juet.ac.in/images/home-facilities-3.png",
  "https://www.juet.ac.in/images/home-facilities-4.png",
  "https://www.juet.ac.in/images/home-facilities-3.png",
];

const getClosestIndex = (value: number, points: number[]) => {
  let closestIndex = 0;
  let closestDistance = Number.POSITIVE_INFINITY;

  points.forEach((point, index) => {
    const distance = Math.abs(point - value);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  return closestIndex;
};

const TimelineSection = () => {
  const markerSize = 28;
  const markerRadius = markerSize / 2;
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const activeIndexRef = useRef(0);
  const [pathLength, setPathLength] = useState(0);
  const [markerPoints, setMarkerPoints] = useState<{ x: number; y: number }[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [markerPulseKey, setMarkerPulseKey] = useState(0);
  const [cardPulseKey, setCardPulseKey] = useState(0);
  const markerX = useMotionValue(500 - markerRadius);
  const markerY = useMotionValue(30);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0%", "end 25%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 78,
    damping: 28,
    mass: 0.42,
  });

  useEffect(() => {
    const updatePathLength = () => {
      if (!pathRef.current) return;

      const totalLength = pathRef.current.getTotalLength();
      setPathLength(totalLength);

      const points = markerStops.map((stop) => pathRef.current!.getPointAtLength(totalLength * stop));
      setMarkerPoints(points);

      const initialPoint = pathRef.current.getPointAtLength(totalLength * markerStops[0]);
      markerX.set(initialPoint.x - markerRadius);
      markerY.set(initialPoint.y - markerRadius);
      activeIndexRef.current = 0;
      setActiveIndex(0);
    };

    updatePathLength();
    window.addEventListener("resize", updatePathLength);
    return () => window.removeEventListener("resize", updatePathLength);
  }, []);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!pathRef.current || pathLength === 0) return;

    const clamped = Math.min(Math.max(latest, 0), 1);
    const point = pathRef.current.getPointAtLength(pathLength * clamped);
    markerX.set(point.x - markerRadius);
    markerY.set(point.y - markerRadius);

    if (markerPoints.length === 0) return;

    const closestIndex = getClosestIndex(clamped, markerStops);
    if (closestIndex !== activeIndexRef.current) {
      activeIndexRef.current = closestIndex;
      setActiveIndex(closestIndex);
      setMarkerPulseKey((prev) => prev + 1);
      setCardPulseKey((prev) => prev + 1);
    }
  });

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative pt-24 pb-40 px-4 overflow-hidden"
      style={{ backgroundColor: "#0a0612", color: "#f5f5f5" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)",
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
        <div className="relative h-[1840px]">
          <svg
            className="absolute left-0 top-0 h-full w-full"
            viewBox="0 0 1000 1840"
            fill="none"
            aria-hidden
          >
            <path
              d={timelinePathD}
              stroke="rgba(255,255,255,0.23)"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <motion.path
              ref={pathRef}
              d={timelinePathD}
              stroke="#FF6A00"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          <motion.div
            key={`marker-${activeIndex}`}
            className="absolute w-12 h-12 rounded-full bg-[#FF6A00] border-4"
            animate={{ scale: [1, 1.22, 1] }}
            transition={{ duration: 0.46, ease: "easeOut" }}
            style={{
              x: markerX,
              y: markerY,
              left: 0,
              top: 0,
              borderColor: "#0a0612",
              willChange: "transform",
            }}
          />

          <motion.div
            key={`marker-pulse-${markerPulseKey}`}
            className="absolute w-12 h-12 rounded-full border border-[#FF6A00]/80"
            initial={{ scale: 1, opacity: 0.75 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              x: markerX,
              y: markerY,
              left: 0,
              top: 0,
              willChange: "transform, opacity",
            }}
          />

          {timelineItems.map((item, index) => {
            const isActive = activeIndex === index;
            const rightAligned = item.align === "right";
            const showImageOnLeft = rightAligned;
            const previewImage = timelinePreviewImages[index % timelinePreviewImages.length];

            return (
              <>
                <motion.article
                  key={`card-${item.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="absolute w-[calc(50%-40px)]"
                  style={{
                    top: item.top,
                    left: rightAligned ? "50%" : "auto",
                    right: rightAligned ? "auto" : "50%",
                    marginLeft: rightAligned ? "40px" : "0",
                    marginRight: rightAligned ? "0" : "40px",
                  }}
                >
                  <div className={`relative flex items-start gap-6 ${rightAligned ? "flex-row" : "flex-row-reverse"}`}>
                    <div
                      className={`text-[6.2rem] lg:text-[6.8rem] leading-none font-display select-none ${
                        isActive ? "text-[#FF6A00]" : "text-white/20"
                      }`}
                    >
                      {item.id}
                    </div>

                    <motion.div
                      key={isActive ? `card-pulse-${item.id}-${cardPulseKey}` : `card-static-${item.id}`}
                      className={`w-[360px] lg:w-[420px] rounded-[18px] px-5 lg:px-6 py-5 lg:py-6 border transition-all duration-300 ${
                        isActive
                          ? "border-[#FF6A00]/65"
                          : "border-white/10"
                      }`}
                      animate={
                        isActive
                          ? {
                              scale: [1, 1.03, 1],
                              boxShadow: [
                                "0 16px 45px rgba(0,0,0,0.35)",
                                "0 0 36px rgba(255,106,0,0.45), 0 16px 45px rgba(0,0,0,0.35)",
                                "0 16px 45px rgba(0,0,0,0.35)",
                              ],
                            }
                          : {
                              scale: 1,
                              boxShadow: "0 16px 45px rgba(0,0,0,0.35)",
                            }
                      }
                      transition={{ duration: 0.48, ease: "easeOut" }}
                      style={{
                        fontFamily: "Roboto, Inter, sans-serif",
                        backgroundColor: "rgba(20,16,30,0.95)",
                      }}
                    >
                      <h3 className={`text-[1.05rem] lg:text-[1.25rem] font-semibold tracking-tight leading-tight ${isActive ? "text-[#FF6A00]" : "text-foreground"}`}>
                        {item.title}
                      </h3>
                      <div className="mt-3 mb-3 border-t border-dashed border-white/20" />
                      <p className="text-[1rem] lg:text-[1.1rem] font-semibold text-foreground"> {item.duration}</p>
                      <p className="mt-2 text-sm lg:text-base leading-relaxed text-foreground/70">{item.description}</p>
                    </motion.div>
                  </div>
                </motion.article>

                <motion.aside
                  key={`preview-${item.id}`}
                  className="pointer-events-none absolute w-[260px] lg:w-[320px]"
                  style={{
                    top: `calc(${item.top} - 20px)`,
                    right: showImageOnLeft ? "50%" : "auto",
                    left: showImageOnLeft ? "auto" : "50%",
                    marginRight: showImageOnLeft ? "130px" : "0",
                    marginLeft: showImageOnLeft ? "0" : "130px",
                  }}
                  initial={false}
                  animate={
                    isActive
                      ? { opacity: 1, scale: 1, x: 0 }
                      : { opacity: 0, scale: 0.88, x: showImageOnLeft ? -28 : 28 }
                  }
                  transition={{ duration: 0.38, ease: "easeOut" }}
                >
                  <div className="overflow-hidden rounded-2xl border border-[#FF6A00]/55 bg-[#120d1d] shadow-[0_0_28px_rgba(255,106,0,0.25)]">
                    <img src={previewImage} alt="Timeline preview" className="h-[170px] w-full object-cover" loading="lazy" />
                  </div>
                </motion.aside>
              </>
            );
          })}
        </div>
      </div>

      <div className="max-w-xl mx-auto relative z-10 md:hidden">
        <div className="space-y-7">
          {timelineItems.map((item, index) => (
            <motion.div
              key={`mobile-${item.id}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl p-5 bg-secondary border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
              style={{ fontFamily: "Roboto, Inter, sans-serif" }}
            >
              <div className="flex items-center gap-3">
                <span className="text-4xl font-display text-[#FF6A00] leading-none">{item.id}</span>
                <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
              </div>
              <div className="mt-3 mb-2 border-t border-dashed border-white/20" />
              <p className="text-base font-semibold text-foreground">{item.duration}</p>
              <p className="mt-2 text-foreground/70">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
