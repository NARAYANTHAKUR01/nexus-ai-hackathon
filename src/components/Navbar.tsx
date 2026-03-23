import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import nexusLogo from "@/assets/nexus-logo.png";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
  { name: "Home", target: "home" },
  { name: "About", target: "about" },
  { name: "Tracks", target: "tracks" },
  { name: "Timeline", target: "timeline" },
  { name: "Sponsors", target: "sponsors" },
  { name: "Speakers", target: "speakers" },
  { name: "Team", target: "organizing-committee" },
  { name: "FAQ", target: "faq" },
  { name: "Contact", target: "contact" },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const isHomeRoute = location.pathname === "/";
  const isTrackRoute = location.pathname.startsWith("/tracks/");


  useEffect(() => {
    if (!isHomeRoute) {
      setActiveSection(isTrackRoute ? "tracks" : "home");
      return;
    }

    const updateActiveSection = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 140) {
        setActiveSection("home");
        return;
      }

      const currentItem = navItems
        .slice(1)
        .find((item) => {
          const section = document.getElementById(item.target);
          if (!section) return false;
          const rect = section.getBoundingClientRect();
          return rect.top <= 180 && rect.bottom >= 180;
        });

      if (currentItem) {
        setActiveSection(currentItem.target);
      } else {
        setActiveSection("home");
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [isHomeRoute, isTrackRoute]);

  useEffect(() => {
    if (!isHomeRoute) return;
    if (!location.hash) return;

    const target = location.hash.replace("#", "");
    const section = document.getElementById(target);
    if (!section) return;

    const yOffset = -96;
    const y = section.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
    setActiveSection(target);
  }, [isHomeRoute, location.hash]);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) {
        setScrollProgress(0);
        return;
      }

      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)));
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const scrollToSection = (target: string) => {
    if (!isHomeRoute) {
      if (target === "home") {
        navigate("/");
      } else {
        navigate(`/#${target}`);
      }
      setMobileMenuOpen(false);
      return;
    }

    if (target === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("home");
      setMobileMenuOpen(false);
      return;
    }

    const section = document.getElementById(target);
    if (!section) return;

    const yOffset = -96;
    const y = section.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });

    setActiveSection(target);
    setMobileMenuOpen(false);
  };


  return (
    <div className="fixed inset-x-0 top-0 z-50 px-4 pt-2">
      <motion.nav
        initial={isMobile ? false : { opacity: 0, y: -20 }}
        animate={isMobile ? undefined : { opacity: 1, y: 0 }}
        transition={isMobile ? undefined : { duration: 0.35 }}
        className={cn(
          "relative mx-auto mt-2 w-full md:w-auto md:max-w-fit",
          "flex items-center justify-between md:justify-center gap-2 md:gap-4",
          "rounded-full px-4 sm:px-6 py-3 bg-background/85 border border-border/70 backdrop-blur-xl shadow-2xl overflow-hidden"
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-primary via-accent to-primary"
          style={{ width: `${scrollProgress}%` }}
        />
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2 mr-1 sm:mr-2"
          aria-label="Go to top"
        >
          <img src={nexusLogo} alt="CodeSrijan" className="h-9 w-auto" />
        </button>

        <div className="hidden md:flex items-center space-x-1 sm:space-x-2">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => scrollToSection(item.target)}
              className={cn(
                "relative items-center flex px-3 py-2 rounded-full transition-colors text-sm",
                activeSection === item.target
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span>{item.name}</span>
              {activeSection === item.target && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute inset-0 rounded-full -z-10 bg-primary/15"
                  transition={{
                    type: "spring",
                    bounce: 0.25,
                    stiffness: 130,
                    damping: 9,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="md:hidden p-2 rounded-full hover:bg-secondary transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5 text-foreground" />
          ) : (
            <Menu className="w-5 h-5 text-foreground" />
          )}
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          isMobile ? (
            <div className="absolute top-full mt-3 inset-x-4 md:hidden glass rounded-xl shadow-lg py-3 px-4">
              <div className="flex flex-col space-y-1">
                {navItems.map((item) => (
                  <button
                    key={`mobile-${item.target}`}
                    onClick={() => scrollToSection(item.target)}
                    className={cn(
                      "relative flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-left",
                      activeSection === item.target
                        ? "bg-primary/15 text-primary font-medium"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-3 inset-x-4 md:hidden glass rounded-xl shadow-lg py-3 px-4"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={`mobile-${item.target}`}
                  onClick={() => scrollToSection(item.target)}
                  className={cn(
                    "relative flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-left",
                    activeSection === item.target
                      ? "bg-primary/15 text-primary font-medium"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
