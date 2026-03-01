import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import nexusLogo from "@/assets/nexus-logo.png";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", target: "home" },
  { name: "About", target: "about" },
  { name: "Tracks", target: "tracks" },
  { name: "Timeline", target: "timeline" },
  { name: "Sponsors", target: "sponsors" },
  { name: "Speakers", target: "speakers" },
  { name: "FAQ", target: "faq" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme-mode");
    const useLight = saved === "light";
    setIsLightMode(useLight);
    document.documentElement.classList.toggle("light", useLight);
  }, []);

  useEffect(() => {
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
  }, []);

  const scrollToSection = (target: string) => {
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

  const toggleTheme = () => {
    setIsLightMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light", next);
      window.localStorage.setItem("theme-mode", next ? "light" : "dark");
      return next;
    });
  };

  return (
    <div className="sticky top-4 z-50 px-4">
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={cn(
          "relative mx-auto mt-2 w-full md:w-auto md:max-w-fit",
          "flex items-center justify-between md:justify-center gap-2 md:gap-4",
          "rounded-full px-4 sm:px-6 py-3 bg-background/85 border border-border/70 backdrop-blur-xl shadow-2xl"
        )}
      >
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2 mr-1 sm:mr-2"
          aria-label="Go to top"
        >
          <img src={nexusLogo} alt="Nexus" className="h-8 w-auto" />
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
          onClick={toggleTheme}
          className="hidden md:inline-flex p-2 rounded-full hover:bg-secondary transition-colors"
          aria-label="Toggle theme"
          title="Toggle light mode"
        >
          {isLightMode ? <Moon className="w-4 h-4 text-foreground" /> : <Sun className="w-4 h-4 text-foreground" />}
        </button>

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
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-3 inset-x-4 md:hidden glass rounded-xl shadow-lg py-3 px-4"
          >
            <div className="flex flex-col space-y-1">
              <button
                onClick={toggleTheme}
                className="relative flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-left text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <span>{isLightMode ? "Switch to Dark" : "Switch to Light"}</span>
              </button>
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
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
