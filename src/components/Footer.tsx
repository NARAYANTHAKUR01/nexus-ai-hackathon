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
    <footer className="border-t border-border py-14 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
        <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8">
          <div className="flex md:justify-end">
            <div className="flex flex-row items-center gap-5 flex-wrap md:flex-nowrap">
            {socials.slice(0, 2).map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon size={22} />
                <span className="text-base md:text-lg font-semibold uppercase tracking-wide">{social.label}</span>
              </a>
            ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <img src={nexusLogo} alt="Nexus logo" className="h-36 md:h-44 w-auto" />
          </div>

          <div className="flex md:justify-start">
            <div className="flex flex-row items-center gap-5 flex-wrap md:flex-nowrap">
            {socials.slice(2).map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon size={22} />
                <span className="text-base md:text-lg font-semibold uppercase tracking-wide">{social.label}</span>
              </a>
            ))}
            </div>
          </div>
        </div>

        <p className="text-sm md:text-base font-body text-center text-muted-foreground">
          Crafted with ❤️ by Team DIC
        </p>
      </div>
    </footer>
  );
};

export default Footer;
