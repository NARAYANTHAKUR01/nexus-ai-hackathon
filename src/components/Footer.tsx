import { Instagram, Linkedin, Twitter, Github } from "lucide-react";
import nexusLogo from "@/assets/nexus-logo.png";

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <div className="flex items-center gap-3">
          <img src={nexusLogo} alt="Nexus" className="h-10 w-auto" />
          <span className="font-display font-bold text-xl text-foreground">NEXUS</span>
        </div>

        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              aria-label={s.label}
            >
              <s.icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-sm text-muted-foreground">
          © 2026 NEXUS — DIC Club, JUET Guna. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
