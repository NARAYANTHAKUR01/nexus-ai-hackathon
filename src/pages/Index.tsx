import Navbar from "@/components/Navbar";
import Seo, { getSiteUrl } from "@/components/Seo";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TracksSection from "@/components/TracksSection";
import TimelineSection from "@/components/TimelineSection";
import SponsorsSection from "@/components/SponsorsSection";
import SpeakersSection from "@/components/SpeakersSection";
import OrganizingCommitteeSection from "@/components/OrganizingCommitteeSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const siteUrl = getSiteUrl();
  const ogImageUrl = siteUrl ? `${siteUrl}/og-image.png` : "/og-image.png";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "CodeSrijan 2026 - National Hackathon on AI for Bharat",
    description:
      "CodeSrijan is a national-level hackathon on AI for Bharat at JUET Guna, India. Join teams to build real-world AI solutions and compete in 2026.",
    startDate: "2026-04-16",
    endDate: "2026-04-19",
    eventAttendanceMode: "OfflineEventAttendanceMode",
    eventStatus: "EventScheduled",
    location: {
      "@type": "Place",
      name: "JUET Guna",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guna",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "CodeSrijan",
    },
    image: ogImageUrl,
    url: siteUrl || undefined,
  };

  return (
    <>
      <Seo
        title="CodeSrijan 2026 | National Hackathon on AI for Bharat"
        description="Join CodeSrijan, India's national-level hackathon on AI for Bharat at JUET Guna (16–19 April 2026). Build real-world AI solutions with your team and compete at a national platform."
        canonicalPath="/"
        ogType="website"
        jsonLd={jsonLd}
      />
      <div className="relative min-h-screen bg-[#0a0612] overflow-x-hidden">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-24 -left-20 h-[22rem] w-[22rem] rounded-full bg-primary/18 blur-[120px] animate-pulse" />
          <div
            className="absolute top-[30%] -right-20 h-[24rem] w-[24rem] rounded-full bg-accent/16 blur-[130px] animate-pulse"
            style={{ animationDuration: "7.5s" }}
          />
          <div
            className="absolute bottom-[-6rem] left-[30%] h-[20rem] w-[20rem] rounded-full bg-primary/14 blur-[110px] animate-pulse"
            style={{ animationDuration: "9s" }}
          />
        </div>
        <Navbar />
        <HeroSection />
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <AboutSection />
        <div className="h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
        <TracksSection />
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <TimelineSection />
        <div className="h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
        <SponsorsSection />
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <SpeakersSection />
        <div className="h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
        <OrganizingCommitteeSection />
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <FAQSection />
        <div className="h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
};

export default Index;
