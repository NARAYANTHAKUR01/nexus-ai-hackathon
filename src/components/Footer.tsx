import { Instagram, Linkedin, Github, PhoneCall, type LucideProps } from "lucide-react";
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
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: XLogo, label: "Twitter", href: "#" },
];

const contacts = [
  { name: "Mr. Aditya Shrivastava", phone: "+91 7828716912", href: "tel:+917828716912" },
  { name: "Mr. Nitesh Panday", phone: "+91 883 958 4024", href: "tel:+918839584024" },
] as const;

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
              <img src={nexusLogo} alt="Code Catalyst logo" className="mx-auto h-28 md:h-32 w-auto" />
              <p className="text-2xl md:text-3xl font-display font-bold tracking-[0.1em] text-primary">CODE CATALYST</p>
              <p className="mt-1 text-xs md:text-sm text-white/60 tracking-wide">National Hackathon on AI for Bharat</p>
            </div>
          </div>

          <div className="flex justify-center md:justify-start">
            <div className="w-full md:w-auto flex flex-row items-center justify-center gap-5 flex-wrap md:flex-nowrap">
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

        <div className="w-full mt-2 grid grid-cols-1 md:grid-cols-3 items-center gap-4 md:gap-6">
          <a
            href={contacts[0].href}
            className="group order-1 flex items-center justify-center md:justify-start gap-3 rounded-2xl border border-white/15 bg-white/[0.03] px-4 py-3 text-left shadow-[0_0_0_1px_rgba(255,106,0,0.15),0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-primary/60 hover:bg-white/[0.06]"
            aria-label={`Call ${contacts[0].name}`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary ring-1 ring-primary/40 transition-transform duration-300 group-hover:scale-105">
              <PhoneCall size={18} />
            </span>
            <span>
              <span className="block text-[0.68rem] uppercase tracking-[0.17em] text-white/50">Contact</span>
              <span className="block text-sm md:text-base font-semibold text-white/90 leading-tight">{contacts[0].name}</span>
              <span className="block text-xs md:text-sm text-primary/90 tracking-wide">{contacts[0].phone}</span>
            </span>
          </a>

          <p className="order-3 md:order-2 text-sm md:text-base font-body text-white/70 tracking-wide text-center">
            Crafted with 🧡 by Team DIC
          </p>

          <a
            href={contacts[1].href}
            className="group order-2 md:order-3 flex items-center justify-center md:justify-end gap-3 rounded-2xl border border-white/15 bg-white/[0.03] px-4 py-3 text-left md:text-right shadow-[0_0_0_1px_rgba(255,106,0,0.15),0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-primary/60 hover:bg-white/[0.06]"
            aria-label={`Call ${contacts[1].name}`}
          >
            <span className="md:order-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary ring-1 ring-primary/40 transition-transform duration-300 group-hover:scale-105">
              <PhoneCall size={18} />
            </span>
            <span className="md:order-1">
              <span className="block text-[0.68rem] uppercase tracking-[0.17em] text-white/50">Contact</span>
              <span className="block text-sm md:text-base font-semibold text-white/90 leading-tight">{contacts[1].name}</span>
              <span className="block text-xs md:text-sm text-primary/90 tracking-wide">{contacts[1].phone}</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
