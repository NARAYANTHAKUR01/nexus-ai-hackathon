import { useMemo, useRef, useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { tracks, type TrackItem } from "@/data/tracks";

const TracksSection = () => {
  const [hoveredTrack, setHoveredTrack] = useState<TrackItem | null>(null);
  const [previewPosition, setPreviewPosition] = useState({ top: 0, left: 0 });
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doubled = [...tracks, ...tracks];
  const activeTrack = useMemo(() => hoveredTrack, [hoveredTrack]);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleTrackEnter = (track: TrackItem, event: MouseEvent<HTMLDivElement>) => {
    clearCloseTimeout();
    const rect = event.currentTarget.getBoundingClientRect();
    const maxTop = Math.max(24, window.innerHeight - 320);

    setPreviewPosition({
      top: Math.min(rect.top - 8, maxTop),
      left: Math.min(rect.right + 12, window.innerWidth - 360),
    });
    setHoveredTrack(track);
  };

  const scheduleClose = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setHoveredTrack(null);
    }, 120);
  };

  return (
    <section id="tracks" className="py-24 overflow-hidden bg-[#050505] text-white">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-bold text-center mb-16"
      >
        <span className="text-gradient">Tracks</span>
      </motion.h2>

      {/* Row 1 */}
      <div className="mb-6 overflow-hidden">
        <div
          className="flex animate-scroll-left w-max gap-6"
          style={{ animationPlayState: hoveredTrack ? "paused" : "running" }}
        >
          {doubled.map((track, i) => (
            <div
              key={`row1-${i}`}
              className="rounded-xl px-6 py-4 flex items-center gap-3 whitespace-nowrap border border-white/15 bg-white/5 backdrop-blur-xl hover:border-primary/40 transition-colors shrink-0"
              onMouseEnter={(event) => handleTrackEnter(track, event)}
              onMouseLeave={scheduleClose}
            >
              <track.icon size={20} className="text-primary" />
              <span className="font-medium text-white">{track.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 reversed */}
      <div className="overflow-hidden">
        <div
          className="flex animate-scroll-left w-max gap-6"
          style={{
            animationDirection: "reverse",
            animationDuration: "30s",
            animationPlayState: hoveredTrack ? "paused" : "running",
          }}
        >
          {doubled.map((track, i) => (
            <div
              key={`row2-${i}`}
              className="rounded-xl px-6 py-4 flex items-center gap-3 whitespace-nowrap border border-white/15 bg-white/5 backdrop-blur-xl hover:border-accent/40 transition-colors shrink-0"
              onMouseEnter={(event) => handleTrackEnter(track, event)}
              onMouseLeave={scheduleClose}
            >
              <track.icon size={20} className="text-accent" />
              <span className="font-medium text-white">{track.name}</span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeTrack && (
          <motion.div
            key={activeTrack.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="fixed z-[70] w-[340px] rounded-2xl border border-primary/40 bg-[#0f1014]/95 p-4 shadow-2xl backdrop-blur-xl"
            style={{ top: previewPosition.top, left: previewPosition.left }}
            onMouseEnter={clearCloseTimeout}
            onMouseLeave={scheduleClose}
          >
            <img
              src={activeTrack.image}
              alt={activeTrack.name}
              className="h-24 w-full object-contain bg-black/35 rounded-xl p-3 mb-4"
            />
            <div className="flex items-center gap-2 mb-2">
              <activeTrack.icon size={18} className="text-primary" />
              <h3 className="text-sm font-semibold text-white leading-tight">{activeTrack.name}</h3>
            </div>
            <p className="text-sm text-white/70 mb-4">{activeTrack.desc}</p>
            <Link
              to={`/tracks/${activeTrack.id}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Read more
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TracksSection;
