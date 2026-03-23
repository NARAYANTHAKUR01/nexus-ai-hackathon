import { Instagram, Linkedin, Github, type LucideProps } from "lucide-react";
import nexusLogo from "@/assets/nexus-logo.png";

const XLogo = ({ size = 22, className }: LucideProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden
  >
    <path
      d="M18.901 2H22L15.232 9.736L23.196 22H16.957L12.067 14.574L5.566 22H2.465L9.704 13.728L2.06 2H8.458L12.879 8.787L18.901 2ZM17.813 20.03H19.53L7.524 3.867H5.68L17.813 20.03Z"
      fill="currentColor"
    />
  </svg>
);

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/codesrijan/" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/development-and-innovation-center-juet-guna-a009453b7" },
  { icon: Github, label: "GitHub", href: "https://github.com/CodeSrijan-DICJUET" },
  { icon: XLogo, label: "Twitter", href: "https://x.com/CodeSrijan_JUET" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-primary/15 py-14 px-4 bg-[#0a0612]">
      <span aria-hidden className="neon-bottom-glow" />
      <span aria-hidden className="neon-sparks-bottom" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 bottom-0 h-44 w-[30rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,hsl(24_100%_50%/0.24)_0%,transparent_70%)]"
      />
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
        <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8">
          <div className="flex justify-center md:justify-end">
            <div className="w-full md:w-auto flex flex-row items-center justify-center gap-5 flex-wrap md:flex-nowrap">
              {socials.slice(0, 2).map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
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
            <div className="text-center">
              <img src={nexusLogo} alt="CodeSrijan logo" className="mx-auto h-28 md:h-32 w-auto" />
              <p className="text-2xl md:text-3xl font-display font-bold tracking-[0.1em] text-primary">CodeSrijan</p>
              <p className="mt-1 text-xs md:text-sm text-white/60 tracking-wide">National Hackathon on AI for Bharat</p>
            </div>
          </div>

          <div className="flex justify-center md:justify-start">
            <div className="w-full md:w-auto flex flex-row items-center justify-center gap-5 flex-wrap md:flex-nowrap">
              {socials.slice(2).map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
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

        <div className="w-full mt-2">
          <p className="text-sm md:text-base font-body text-white/70 tracking-wide text-center">
            development.innovation@juetguna.in
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
