import { motion } from "framer-motion";
import nexusLogo from "@/assets/nexus-logo.png";
import dicLogo from "@/assets/dic-logo.png";
import juetLogo from "@/assets/juet-logo.png";
import { Calendar, MapPin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

      {/* Logos */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-6 md:gap-10 mb-8"
      >
        <img src={juetLogo} alt="JUET" className="h-16 md:h-24 w-auto" />
        <img src={nexusLogo} alt="NEXUS" className="h-20 md:h-32 w-auto" />
        <img src={dicLogo} alt="DIC" className="h-16 md:h-24 w-auto" />
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-3">
          <span className="text-gradient">NEXUS</span>
        </h1>
        <p className="text-lg md:text-2xl font-display text-muted-foreground tracking-widest uppercase">
          National Hackathon on AI for Bharat
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 mb-10"
      >
        <a
          href="#"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:scale-105 transition-transform glow-orange"
        >
          <svg width="20" height="20" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 0L28.66 7.5V22.5L15 30L1.34 22.5V7.5L15 0Z" fill="currentColor"/>
          </svg>
          Apply with Devfolio
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-border bg-secondary text-secondary-foreground font-semibold text-base hover:scale-105 transition-transform hover:border-primary/50"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z"/>
          </svg>
          Join Discord
        </a>
      </motion.div>

      {/* Date & Venue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex items-center gap-6 text-muted-foreground font-display text-sm md:text-base tracking-wider"
      >
        <span className="flex items-center gap-2">
          <Calendar size={16} className="text-primary" />
          17–19 April 2026
        </span>
        <span className="w-1 h-1 rounded-full bg-primary" />
        <span className="flex items-center gap-2">
          <MapPin size={16} className="text-primary" />
          JUET Guna
        </span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
