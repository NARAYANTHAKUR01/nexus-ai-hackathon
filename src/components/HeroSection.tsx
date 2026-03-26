import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import nexusLogo from "@/assets/nexus-logo.png";
import dicLogo from "@/assets/dic-logo.png";
import devfolioColoredLogo from "@/assets/Devfolio_Logo-Colored.png";
import juetLogo from "@/assets/juet-logo.png";
import { Calendar, MapPin } from "lucide-react";
import { GridScan } from "@/components/GridScan";
import arvrmrLogo from "../assets/Ar.png";
import bitwiseLogo from "../assets/logos/bitwise.png";
import botnetLogo from "../assets/logos/botnet.png";
import civilLogo from "../assets/logos/CIVIL LOGO.png";
import csiLogo from "../assets/logos/csi-logo.png";
import ctcLogo from "../assets/logos/CTC.png";
import devLogo from "../assets/logos/dev.png";
import geeksForGeeksLogo from "../assets/logos/GeeksforGeeks.svg.png";
import isfLogo from "../assets/logos/ISF_logo.png";
import mesLogo from "../assets/logos/mes.png";
import mmLogo from "../assets/logos/mm.png";
import mozillaLogo from "../assets/logos/MOZILLA.png";
import publicationLogo from "../assets/logos/publication.png";
import rospinotClubLogo from "../assets/logos/rospinot_logo (1).png";

const typeLines = [
  "National Hackathon on AI for Bharat",
  "Build the Future with CodeSrijan",
];

const partnerLogos = [
  { src: dicLogo, alt: "DIC" },
  { src: arvrmrLogo, alt: "AR VR MR" },
  { src: rospinotClubLogo, alt: "Rospinot Club" },
  { src: bitwiseLogo, alt: "Bitwise" },
  { src: botnetLogo, alt: "Botnet" },
  { src: civilLogo, alt: "Civil Logo" },
  { src: csiLogo, alt: "CSI", className: "max-h-[84%] md:max-h-[82%]" },
  { src: ctcLogo, alt: "CTC", className: "max-h-[82%] md:max-h-[80%]" },
  { src: devLogo, alt: "Dev" },
  {
    src: geeksForGeeksLogo,
    alt: "GeeksforGeeks",
    className: "max-h-[70%] md:max-h-[60%]",
  },
  { src: isfLogo, alt: "ISF", className: "max-h-[80%] md:max-h-[78%]" },
  { src: mesLogo, alt: "MES", className: "max-h-[99%]" },
  { src: mmLogo, alt: "MM" },
  { src: mozillaLogo, alt: "Mozilla" },
  { src: publicationLogo, alt: "Publication" },
];
const marqueeLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

const HeroSection = () => {
  const [lineIndex, setLineIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://apply.devfolio.co/v2/sdk.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    const currentLine = typeLines[lineIndex];
    let index = 0;

    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(currentLine.slice(0, index));
      if (index >= currentLine.length) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setLineIndex((prev) => (prev + 1) % typeLines.length);
          setTypedText("");
        }, 1300);
      }
    }, 45);

    return () => window.clearInterval(timer);
  }, [lineIndex]);

  return (
    <section
      className="mt-[10px] relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20 md:pt-0"
      style={{ backgroundColor: "#0a0612" }}
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <GridScan
          className="w-full h-full"
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#C46A2A"
          gridScale={0.1}
          scanColor="#D97733"
          scanOpacity={0.32}
          enablePost
          bloomIntensity={0.45}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.14)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(280_85%_60%/0.08)_0%,transparent_50%)]" />
      <motion.div
        animate={{ opacity: [0.22, 0.42, 0.22], scale: [1, 1.1, 1] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[140px]"
      />
      <motion.div
        animate={{ opacity: [0.14, 0.3, 0.14], scale: [1.03, 1, 1.03] }}
        transition={{ duration: 7.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[58%] left-[52%] h-[23rem] w-[23rem] rounded-full bg-accent/22 blur-[128px]"
      />
      <motion.div
        animate={{ opacity: [0.06, 0.15, 0.06], scale: [1, 1.05, 1] }}
        transition={{ duration: 9.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[25%] h-[18rem] w-[18rem] rounded-full bg-[hsl(220_80%_55%/0.2)] blur-[120px]"
      />

      <motion.div
        animate={{ opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-[7%] rounded-[2rem] shadow-[0_0_90px_hsl(var(--primary)/0.16)]"
      />

      <motion.div
        className="absolute top-24 left-3 md:top-8 md:left-6 z-30 flex items-center gap-3 md:gap-4"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src={juetLogo}
          alt="JUET"
          className="md:block h-16 w-16 md:h-32 md:w-32 object-contain"
        />
        {/* <img src={dicLogo} alt="DIC" className="hidden md:block h-16 w-16 md:h-24 md:w-24 object-contain" /> */}
      </motion.div>
      <motion.div
        className="absolute top-24 right-3 z-30 md:hidden"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src={dicLogo}
          alt="DIC"
          className="h-16 w-16 md:h-24 md:w-24 object-contain"
        />
      </motion.div>

      <motion.div
        className="absolute top-24 right-3 md:top-8 md:right-6 z-30 hidden md:flex items-center gap-3 md:gap-4"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src={dicLogo}
          alt="DIC"
          className="h-16 w-16 md:h-32 md:w-32 object-contain"
        />

        <img
          src={rospinotClubLogo}
          alt="Rospinot"
          className="hidden h-24 w-[220px] rounded-md object-contain"
        />
        <img
          src={arvrmrLogo}
          alt="AR VR MR"
          className="hidden h-16 w-16 md:h-18 md:w-18 rounded-md"
        />
      </motion.div>

      <div className="relative z-10 flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-5 flex items-center justify-center"
        >
          <motion.div
            className="w-28 md:w-44 mt-14 flex justify-center"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 8.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={nexusLogo}
              alt="CodeSrijan"
              className="h-20 w-auto md:h-40 "
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <h1 className="relative text-4xl md:text-6xl font-display font-extrabold tracking-[0.06em] mb-2">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              CodeSrijan
            </span>
          </h1>

          <p className="text-base mb-3 md:text-xl font-body text-white/85 tracking-wide min-h-[2rem] md:min-h-[2.2rem] [text-shadow:0_0_24px_hsl(263_90%_63%/0.25)]">
            {typedText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block ml-1 text-accent"
            >
              |
            </motion.span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mb-5 flex items-center gap-4 md:gap-6 text-sm md:text-base tracking-wider text-white/90 rounded-full border border-primary/25 bg-black/30 px-5 md:px-7 py-3 backdrop-blur-lg shadow-[0_0_35px_hsl(263_90%_63%/0.16)]"
        >
          <span className="flex items-center gap-2">
            <Calendar
              size={16}
              className="text-primary drop-shadow-[0_0_10px_hsl(263_90%_63%/0.4)]"
            />
            16–19 April 2026
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="flex items-center gap-2">
            <MapPin
              size={16}
              className="text-primary drop-shadow-[0_0_10px_hsl(263_90%_63%/0.4)]"
            />
            JUET Guna
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex flex-col items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-[0_0_55px_hsl(263_90%_63%/0.35)]"
          >
            <img
              src={devfolioColoredLogo}
              alt="DEVFOLIO LOGO"
              className="h-8 w-auto object-contain"
            />
            <div
              className="apply-button"
              data-hackathon-slug="codesriijan"
              data-button-theme="dark"
              style={{ height: "44px", width: "312px" }}
            ></div>
          </motion.div>

          <motion.a
            href="https://discord.gg/jvyFn4Pp8C"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            className="relative inline-flex items-center justify-center rounded-full border border-primary/30 bg-background/30 px-8 py-4 text-base font-semibold text-foreground backdrop-blur-xl min-w-[240px]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute left-8"
            >
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z" />
            </svg>
            Join Discord
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 md:mt-10 w-full overflow-hidden rounded-full border border-primary/25 bg-black/30 py-3 backdrop-blur-lg"
        >
          <div
            className="flex w-max items-center gap-8 animate-scroll-right [will-change:transform] [transform:translate3d(0,0,0)]"
            style={{ animationDirection: "reverse", animationDuration: "28s" }}
          >
            {marqueeLogos.map((logo, index) => (
              <div
                key={`${logo.alt}-${index}`}
                className="h-14 w-24 md:h-16 md:w-36 shrink-0 flex items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={`max-h-full max-w-full object-contain ${logo.className ?? ""}`}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
