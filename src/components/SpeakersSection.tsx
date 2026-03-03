import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const people = [
  { id: "s1", name: "Coming Soon", role: "AI Researcher, IIT Delhi", img: "https://i.pravatar.cc/300?img=1", type: "Speaker" },
  { id: "s2", name: "Coming Soon", role: "CTO, TechBharat", img: "https://i.pravatar.cc/300?img=3", type: "Speaker" },
  { id: "s3", name: "Coming Soon", role: "ML Engineer, Google", img: "https://i.pravatar.cc/300?img=5", type: "Speaker" },
  { id: "m1", name: "Coming Soon", role: "Blockchain Expert", img: "https://i.pravatar.cc/300?img=7", type: "Mentor" },
  { id: "m2", name: "Coming Soon", role: "IoT Lead, Bosch", img: "https://i.pravatar.cc/300?img=9", type: "Mentor" },
  { id: "m3", name: "Coming Soon", role: "Startup Mentor", img: "https://i.pravatar.cc/300?img=11", type: "Mentor" },
];

const SpeakersSection = () => {
  return (
    <section id="speakers" className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-[#100e1a] to-[#0a0612]">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 70% 20%, hsl(24 100% 50% / 0.06), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "5px 5px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl text-center font-bold tracking-tight">
            <span className="text-white">Speakers</span> <span className="text-primary">& Mentors</span>
          </h2>
          <p className="mt-4 text-center text-white/65 max-w-2xl mx-auto text-sm md:text-base">
            Meet the voices guiding NEXUS — industry leaders, domain experts, and mentors helping teams ship impactful ideas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {people.map((person, i) => (
            <motion.article
              key={person.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-[#13101e] to-[#0c0a14] px-6 py-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_44px_rgba(139,92,246,0.12)]"
            >
              <div className="hex-glow-cluster" aria-hidden>
                <span className="hex-cell hex-1" />
                <span className="hex-cell hex-2 glow" />
                <span className="hex-cell hex-3" />
                <span className="hex-cell hex-4" />
                <span className="hex-cell hex-5 glow" />
                <span className="hex-cell hex-6" />
                <span className="hex-cell hex-7" />
                <span className="hex-cell hex-8" />
                <span className="hex-cell hex-9 glow" />
              </div>
              <span className="neon-top-glow" />
              <span className="neon-sparks" />
              <span className="neon-bottom-glow" />
              <span className="neon-sparks-bottom" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative h-24 w-24">
                  <div className="absolute inset-0 rounded-full border border-primary/60 shadow-[0_0_16px_rgba(139,92,246,0.28)] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(139,92,246,0.45)]" />
                  <img
                    src={person.img}
                    alt={person.name}
                    className="h-full w-full rounded-full object-cover p-1 transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>

                <span className="mt-4 inline-flex items-center rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {person.type}
                </span>

                <h3 className="mt-4 text-xl font-bold text-white tracking-tight">{person.name}</h3>
                <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed min-h-[2.75rem]">{person.role}</p>

                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-primary text-sm font-semibold opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpeakersSection;
