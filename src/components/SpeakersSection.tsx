import nehaImage from "../assets/speaker/neha.png";
import amitanshuImage from "../assets/speaker/amitanshu.png";
import vivekRusiaImage from "../assets/speaker/Vivek_russia.jpeg";
import lentinJosephImage from "../assets/speaker/Lentin-Joseph.jpeg";
import { useIsMobile } from "@/hooks/use-mobile";

const people = [
  { id: "s1", name: "Ms. Neha Jain", role: "Data Scientist\n@Google", img: nehaImage, type: "Speaker" },
  { id: "m1", name: "Dr. Amitanshu Pattanaik", role: "Senior Scientist\n@DRDO", img: amitanshuImage, type: "Mentor" },
  { id: "s2", name: "Mr. Vivek Rusia", role: "Global IT Program Leader in Germany", img: vivekRusiaImage, type: "Speaker" },
  { id: "s4", name: "Mr. Lentin Joseph", role: "Author of 11 Robotics & ROS books\nCEO of RUNTIME Robotics and Founder of Robocademy", img: lentinJosephImage, type: "Speaker" },
];

const SpeakersSection = () => {
  const isMobile = useIsMobile();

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
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl text-center font-bold tracking-tight">
            <span className="text-white">Speakers</span> <span className="text-primary">& Mentors</span>
          </h2>
          <p className="mt-4 text-center text-white/65 max-w-2xl mx-auto text-sm md:text-base">
            Meet the voices guiding CodeSrijan - industry leaders, domain experts, and mentors helping teams ship impactful ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {people.map((person) => (
            <article
              key={person.id}
              className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-[#13101e] to-[#0c0a14] px-6 py-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_44px_rgba(139,92,246,0.12)]"
            >
              {!isMobile ? <div className="hex-glow-cluster" aria-hidden>
                <span className="hex-cell hex-1" />
                <span className="hex-cell hex-2 glow" />
                <span className="hex-cell hex-3" />
                <span className="hex-cell hex-4" />
                <span className="hex-cell hex-5 glow" />
                <span className="hex-cell hex-6" />
                <span className="hex-cell hex-7" />
                <span className="hex-cell hex-8" />
                <span className="hex-cell hex-9 glow" />
              </div> : null}
              {!isMobile ? <span className="neon-top-glow" /> : null}
              {!isMobile ? <span className="neon-sparks" /> : null}
              {!isMobile ? <span className="neon-bottom-glow" /> : null}
              {!isMobile ? <span className="neon-sparks-bottom" /> : null}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative h-32 w-32">
                  <div className="absolute inset-0 rounded-full border border-primary/60 shadow-[0_0_16px_rgba(139,92,246,0.28)] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(139,92,246,0.45)]" />
                  <img
                    src={person.img}
                    alt={person.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-full object-cover p-1 transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>

                <span className="mt-4 inline-flex items-center rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {person.type}
                </span>

                <h3 className="mt-4 text-xl font-bold text-white tracking-tight">{person.name}</h3>
                <p className="mt-2 min-h-[2.75rem] whitespace-pre-line text-sm leading-relaxed text-[#9CA3AF]">{person.role}</p>

                {/* <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-primary text-sm font-semibold opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                >
                  LinkedIn
                </a> */}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpeakersSection;
