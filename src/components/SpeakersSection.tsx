import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const people = [
  { name: "Coming Soon", role: "AI Researcher, IIT Delhi", img: "https://i.pravatar.cc/300?img=1" },
  { name: "Coming Soon", role: "CTO, TechBharat", img: "https://i.pravatar.cc/300?img=3" },
  { name: "Coming Soon", role: "ML Engineer, Google", img: "https://i.pravatar.cc/300?img=5" },
  { name: "Coming Soon", role: "Blockchain Expert", img: "https://i.pravatar.cc/300?img=7" },
  { name: "Coming Soon", role: "IoT Lead, Bosch", img: "https://i.pravatar.cc/300?img=9" },
  { name: "Coming Soon", role: "Startup Mentor", img: "https://i.pravatar.cc/300?img=11" },
];

const SpeakersSection = () => {
  const [featured, ...rest] = people;

  return (
    <section id="speakers" className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-[#121217] to-[#09090c]">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "5px 5px",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,106,0,0.16),transparent_42%),radial-gradient(circle_at_80%_72%,rgba(255,106,0,0.09),transparent_40%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-left"
        >
          <h2 className="text-3xl md:text-5xl text-center font-bold tracking-tight">
            <span className="text-white">Speakers</span> <span className="text-primary">& Mentors</span>
          </h2>
        </motion.div>

        <div className="space-y-6 md:space-y-7">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group rounded-2xl border border-primary/30 bg-[#111111] px-6 py-6 md:px-8 md:py-8 shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_52px_rgba(0,0,0,0.45)] hover:border-primary/50"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
              <div className="relative mx-auto md:mx-0 h-32 w-32 md:h-36 md:w-36">
                <div className="absolute inset-0 rounded-full border border-primary/65 shadow-[0_0_20px_rgba(255,106,0,0.35)] transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(255,106,0,0.52)]" />
                <img
                  src={featured.img}
                  alt={featured.name}
                  className="h-full w-full rounded-full object-cover p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="text-left flex-1">
                <h3 className="text-2xl md:text-[1.9rem] font-bold text-white tracking-tight">{featured.name}</h3>
                <p className="mt-3 text-base text-[#9CA3AF] font-medium">{featured.role}</p>
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-primary text-sm font-semibold opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </motion.article>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((person, i) => (
              <motion.article
                key={person.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group rounded-2xl border border-primary/25 bg-[#0f0f12] px-5 py-5 shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_44px_rgba(0,0,0,0.4)]"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0">
                    <div className="absolute inset-0 rounded-full border border-primary/60 shadow-[0_0_16px_rgba(255,106,0,0.28)] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(255,106,0,0.45)]" />
                    <img
                      src={person.img}
                      alt={person.name}
                      className="h-full w-full rounded-full object-cover p-1 transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-white tracking-tight truncate">{person.name}</h3>
                    <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">{person.role}</p>
                    <a
                      href="#"
                      className="mt-4 inline-flex items-center gap-2 text-primary text-sm font-semibold opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                    >
                      <Linkedin size={14} /> LinkedIn
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpeakersSection;
