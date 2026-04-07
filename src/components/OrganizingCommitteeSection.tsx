import manojGaurImage from "../assets/image.png";
import JitendraImage from "../assets/jitendra.png";
import NiteshImage from "../assets/nitesh.jpeg";
import OmeshImage from "../assets/core_team/omesh.png";
import RajeshImage from "../assets/Rajesh.png";
import AdityaImage from "../assets/ADITYA.png";
import defaultImage from "../assets/default.png";
import BaaqarImage from "../assets/core_team/Baaqar.jpg";
import DivyaImage from "../assets/core_team/Divya.jpeg";
import KavyaImage from "../assets/core_team/Kavya.jpg";
import VarunImage from "../assets/core_team/Varun.jpeg";
import SiddhantImage from "../assets/core_team/Siddhant.png";
import kavyaSingnal from "../assets/core_team/kavyaSingnal.jpeg";
import PushkarDubeyImage from "../assets/core_team/pushkar dubey.jpeg";
import PushkarImage from "../assets/core_team/Pushkar.png";
import RanjanImage from "../assets/core_team/Ranjan.png";
import RishabhImage from "../assets/core_team/Rishabh.png";
import { useIsMobile } from "@/hooks/use-mobile";

type Profile = {
  name: string;
  image: string;
  role?: string;
  imageFit?: "cover" | "contain";
};

const chiefPatrons: Profile[] = [
  {
    name: "Shri Jaiprakash Gaur",
    image: "https://www.juet.ac.in/images/Images-1/jaiprakashgaur.jpg",
    role: "Chairman, Jaypee Group",
    imageFit: "contain",
  },
  {
    name: "Shri Manoj Gaur",
    image: manojGaurImage,
    role: "Managing Director, Jaypee Group Chancellor, Jaypee Universities",
  },
];

const patrons: Profile[] = [
  {
    name: "Prof. S.C. Saxena",
    image: "https://tse3.mm.bing.net/th/id/OIP.S3vEl0zEqZhqoWBwdi-w7AHaHW?rs=1&pid=ImgDetMain&o=7&rm=3",
    role: "Pro-Chancellor, JIIT",
    imageFit: "contain",
  },
  {
    name: "Shri D.S. Ahuja",
    image: "https://www.juet.ac.in/jaypee/images/Images-1/COO.png",
    role: "Chief Executive Officer, JUET",
    imageFit: "contain",
  },
  {
    name: "Prof. D.K. Rai",
    image:
      "https://cms.juet.ac.in/uploads/media/image/691a81ee-af85-4db3-98bb-d8a0e395fc8a.png",
    role: "Vice Chancellor, JUET",
  },
];

const coPatrons: Profile[] = [
  {
    name: "Prof. Vipin Tyagi",
    image:
      "https://cms.juet.ac.in/uploads/media/image/e0bd9a2c-f4bd-484a-8a1a-e3657392c3cf.png",
    role: "Dean (Academics & Research)",
  },
  {
    name: "Prof. Sanjay Garg",
    image:
      "https://cms.juet.ac.in/uploads/media/image/a8db26f4-fece-4333-aca7-33f063d68391.png",
    role: "Dean (Innovation & Research)",
  },
  {
    name: "Col. Rajeev Kumar (Retd.)",
    image: RajeshImage,
    role: "Registrar, JUET",
  },
];

const conveners: Profile[] = [
  {
    name: "Dr. Dinesh Kumar Verma",
    image:
      "https://cms.juet.ac.in/uploads/media/image/a5dfe71a-6abb-492d-8f4a-c9803a76f84e.png",
    imageFit: "contain",
  },
  {
    name: "Dr. Amit Kumar Srivastava",
    image:
      "https://cms.juet.ac.in/uploads/media/image/bbd17ad4-4c93-48e4-858d-4180bc4be8e4.png",
  },
  {
    name: "Dr. Jitendra Parmar",
    image: JitendraImage,
    imageFit: "contain",
  },
  {
    name: "Dr. Rajneesh Atre",
    image:
      "https://cms.juet.ac.in/uploads/media/image/b34637fc-e294-44b8-b6b5-5e43ab46e9bd.png",
  },
];

const coConveners: Profile[] = [
  // {
  //   name: "Dr. Kunj Bihari Meena",
  //   image: "https://cms.juet.ac.in/uploads/media/image/e596ba3f-ecb5-4164-88da-c76e243f0a06.png",
  // },
  {
    name: "Dr. Sandeep Srivastava",
    image:
      "https://cms.juet.ac.in/uploads/media/image/6a555c2f-3e0f-4c4e-9ecf-6725dd460dc1.png",
  },
  {
    name: "Dr. Neha Sharma",
    image:
      "https://cms.juet.ac.in/uploads/media/image/d91bdcd7-d07f-4424-ae62-23c75c569347.jpg",
  },
];

const techTeam: Profile[] = [
  {
    name: "Dr. Manish Patidar",
    image:
      "https://cms.juet.ac.in/uploads/media/image/3329f275-e66e-4114-959e-2d80b86c4680.png",
  },
  {
    name: "Dr. Rahul Shrivastava",
    image:
      "https://cms.juet.ac.in/uploads/media/image/7b3f9515-3281-4fbd-926c-e44ac2aa068a.png",
  },
  {
    name: "Dr. Pankaj Gupta",
    image:
      "https://cms.juet.ac.in/uploads/media/image/38415c30-bc3a-47d7-9074-cca58ac5f2e0.png",
  },
  {
    name: "Dr. Abhishek Verma",
    image:
      "https://cms.juet.ac.in/uploads/media/image/e18422f5-96e5-4332-98a6-4cc4d110164e.png",
  },
];

const organizers: Profile[] = [
  {
    name: "Mr. Nitesh Pandey",
    image: NiteshImage,
    imageFit: "contain",
  },
  {
    name: "Mr. Aditya Shrivastava",
    image: AdityaImage,
  },
];

const studentTeam: Profile[] = [
  {
    name: "Baaqar Naqi",
    image: BaaqarImage,
    imageFit: "contain",
  },
 
  {
    name: "Omesh Sehrawat",
    image: OmeshImage,
    imageFit: "contain",
  },
  {
    name: "Pushkar Chaturvedi",
    image: PushkarImage,
    imageFit: "contain",
  },
  {
    name: "Ranjan Mishra",
    image: RanjanImage,
    imageFit: "cover",
  },
  {
    name: "Rishabh Jain",
    image: RishabhImage,
    imageFit: "contain",
  },
   {
    name: "Pushkar Dubey",
    image: PushkarDubeyImage,
    imageFit: "contain",
  },
  {
    name: "Divya Jain",
    image: DivyaImage,
    imageFit: "contain",
  },
  {
    name: "Kavya Agrawal",
    image: KavyaImage,
    imageFit: "cover",
  },
   {
    name: "Kavya Singhal",
    image: kavyaSingnal,
    imageFit: "contain",
  },{
    name: "Siddhant Vashisth",
    image: SiddhantImage,
    imageFit: "contain",
  },
  {
    name: "Varun Sehgal",
    image: VarunImage,
    imageFit: "contain",
  },
];

const ProfileCard = ({ profile, isMobile }: { profile: Profile; isMobile: boolean }) => (
  <article className="group relative h-full w-full overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-[#13101e] to-[#0c0a14] p-5 text-center shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
    <span
      aria-hidden
      className="absolute left-3 top-3 h-16 w-16 rounded-tl-2xl border-l-2 border-t-2 border-primary/70"
    />
    <span
      aria-hidden
      className="absolute bottom-3 right-3 h-16 w-16 rounded-br-2xl border-b-2 border-r-2 border-primary/70"
    />

    {!isMobile ? <div
      aria-hidden
      className="hex-glow-cluster right-0 top-0 scale-[0.9] opacity-40"
    >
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

    <div className="relative z-10 mx-auto h-56 w-full overflow-hidden rounded-xl border border-primary/40 bg-black/20">
      <img
        src={profile.image}
        alt={profile.name}
        onError={(event) => {
          event.currentTarget.src = defaultImage;
        }}
        className={`h-full w-full ${profile.imageFit === "contain" ? "object-contain p-1" : "object-cover"} transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </div>
    <h4 className="relative z-10 mt-5 text-lg md:text-xl font-semibold text-white">
      {profile.name}
    </h4>
    {profile.role ? (
      <p className="relative z-10 mt-1 text-sm text-primary/90">
        {profile.role}
      </p>
    ) : null}
  </article>
);

const CoreTeamCard = ({ profile, isMobile }: { profile: Profile; isMobile: boolean }) => (
  <article className="group relative h-full w-full overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-[#13101e] to-[#0c0a14] p-5 text-center shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
    <span
      aria-hidden
      className="absolute left-3 top-3 h-16 w-16 rounded-tl-2xl border-l-2 border-t-2 border-primary/70"
    />
    <span
      aria-hidden
      className="absolute bottom-3 right-3 h-16 w-16 rounded-br-2xl border-b-2 border-r-2 border-primary/70"
    />

    {!isMobile ? <div
      aria-hidden
      className="hex-glow-cluster right-0 top-0 scale-[0.9] opacity-40"
    >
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

    <div className="relative z-10 mx-auto h-56 w-full overflow-hidden rounded-xl border border-primary/40 bg-black/20">
      <img
        src={profile.image}
        alt={profile.name}
        onError={(event) => {
          event.currentTarget.src = defaultImage;
        }}
        className={`h-full w-full ${profile.imageFit === "contain" ? "contain" : "object-contain p-1"} transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </div>
    <h4 className="relative z-10 mt-5 text-lg md:text-xl font-semibold text-white">
      {profile.name}
    </h4>
    {profile.role ? (
      <p className="relative z-10 mt-1 text-sm text-primary/90">
        {profile.role}
      </p>
    ) : null}
  </article>
);

const SliderSectionBlock = ({
  title,
  profiles,
  isMobile,
}: {
  title: string;
  profiles: Profile[];
  isMobile: boolean;
}) => (
  <div className="space-y-5">
    <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wide text-center">
      {title}
    </h3>
    <div className="overflow-hidden">
      <div
        className="flex w-max items-stretch gap-6 animate-scroll-left [will-change:transform] [transform:translate3d(0,0,0)]"
        style={{ animationDuration: "34s" }}
      >
        {[...profiles, ...profiles].map((profile, index) => (
          <div key={`${profile.name}-${index}`} className="w-[320px] shrink-0">
            <CoreTeamCard profile={profile} isMobile={isMobile} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SectionBlock = ({
  title,
  profiles,
  isMobile,
}: {
  title: string;
  profiles: Profile[];
  isMobile: boolean;
}) => (
  <div className="space-y-5">
    <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wide text-center">
      {title}
    </h3>
    <div className="flex flex-wrap items-stretch justify-center gap-6">
      {profiles.map((profile) => (
        <div
          key={profile.name}
          className="w-full max-w-[320px] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
        >
          <ProfileCard profile={profile} isMobile={isMobile} />
        </div>
      ))}
    </div>
  </div>
);

const OrganizingCommitteeSection = () => {
  const isMobile = useIsMobile();

  return (
    <section
      id="organizing-committee"
      className="relative py-24 px-4 bg-gradient-to-b from-[#100e1a] to-[#0a0612]"
    >
      {!isMobile ? <div aria-hidden className="team-hex-grid-bg" /> : null}
      {!isMobile ? <div aria-hidden className="team-hex-grid-glow" /> : null}

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Organizing <span className="text-primary">Team</span>
          </h2>
          <p className="mt-4 text-white/65 max-w-3xl mx-auto text-sm md:text-base">
            Leadership and organizing committee guiding the event.
          </p>
        </div>

        <SectionBlock title="Chief Patrons" profiles={chiefPatrons} isMobile={isMobile} />
        <SectionBlock title="Patrons" profiles={patrons} isMobile={isMobile} />
        <SectionBlock title="Co-Patrons" profiles={coPatrons} isMobile={isMobile} />
        <SectionBlock title="Conveners" profiles={conveners} isMobile={isMobile} />
        <SectionBlock title="Co-Conveners" profiles={coConveners} isMobile={isMobile} />
        <SectionBlock title="Tech Team" profiles={techTeam} isMobile={isMobile} />
        <SectionBlock title="Organizers" profiles={organizers} isMobile={isMobile} />
        <SliderSectionBlock title="Core Team" profiles={studentTeam} isMobile={isMobile} />
      </div>
    </section>
  );
};

export default OrganizingCommitteeSection;
