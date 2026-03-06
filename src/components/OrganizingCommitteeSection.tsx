import { motion } from "framer-motion";

type Profile = {
  name: string;
  image: string;
  role?: string;
};

const chiefPatrons: Profile[] = [
  {
    name: "Shri Jaiprakash Gaur",
    image: "https://www.juet.ac.in/images/Images-1/jaiprakashgaur.jpg",
  },
  {
    name: "Mr. Manoj Gaur",
    image: "https://www.jiit.ac.in/sites/default/files/Shri%20Manoj%20Gaurji.jpg",
  },
];

const patron: Profile[] = [
  {
    name: "Prof. D.K. Rai",
    image: "https://cms.juet.ac.in/uploads/media/image/691a81ee-af85-4db3-98bb-d8a0e395fc8a.png",
  },
];

const conveners: Profile[] = [
  {
    name: "Dr. Amit Kumar Srivastava",
    image: "https://cms.juet.ac.in/uploads/media/image/bbd17ad4-4c93-48e4-858d-4180bc4be8e4.png",
  },
  {
    name: "Dr. Dinesh Kumar Verma",
    image: "https://cms.juet.ac.in/uploads/media/image/a5dfe71a-6abb-492d-8f4a-c9803a76f84e.png",
  },
];

const coConveners: Profile[] = [
  {
    name: "Dr. Rajneesh Atre",
    image: "https://cms.juet.ac.in/uploads/media/image/b34637fc-e294-44b8-b6b5-5e43ab46e9bd.png",
  },
  {
    name: "Dr. Jitendra Parmar",
    image: "https://cms.juet.ac.in/uploads/media/image/2267f170-cbb8-44fe-bfc0-ddb6b79ace4a.JPG",
  },
];

const organizers: Profile[] = [
  {
    name: "Mr. Aditya Shrivastava",
    image: "https://i.pravatar.cc/300?img=12",
    role: "Organizer",
  },
  {
    name: "Mr. Nitesh Pandey",
    image: "https://i.pravatar.cc/300?img=15",
    role: "Organizer",
  },
];

const committeeProfiles: Profile[] = [
  { name: "Dr. Neha Sharma", role: "Co-Organizer", image: "https://i.pravatar.cc/300?img=21" },
  { name: "Prof. Vivek Tiwari", role: "Co-Organizer", image: "https://i.pravatar.cc/300?img=22" },
  { name: "Mr. Shubham Singh", role: "Organizing Committee", image: "https://i.pravatar.cc/300?img=23" },
  { name: "Ms. Akanksha Mishra", role: "Organizing Committee", image: "https://i.pravatar.cc/300?img=24" },
  { name: "Mr. Raghav Patel", role: "Organizing Committee", image: "https://i.pravatar.cc/300?img=25" },
  { name: "Ms. Priya Sengar", role: "Organizing Committee", image: "https://i.pravatar.cc/300?img=26" },
  { name: "Dr. Saurabh Jain", role: "Organizing Committee", image: "https://i.pravatar.cc/300?img=27" },
  { name: "Ms. Kavya Gupta", role: "Organizing Committee", image: "https://i.pravatar.cc/300?img=28" },
];

const ProfileCard = ({ profile }: { profile: Profile }) => (
  <article className="group relative w-full max-w-[320px] overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-[#13101e] to-[#0c0a14] p-5 text-center shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
    <span aria-hidden className="absolute left-3 top-3 h-16 w-16 rounded-tl-2xl border-l-2 border-t-2 border-primary/70" />
    <span aria-hidden className="absolute bottom-3 right-3 h-16 w-16 rounded-br-2xl border-b-2 border-r-2 border-primary/70" />

    <div aria-hidden className="hex-glow-cluster right-0 top-0 scale-[0.9] opacity-40">
      <span className="hex-cell hex-1" />
      <span className="hex-cell hex-2 glow" />
      <span className="hex-cell hex-3" />
      <span className="hex-cell hex-4" />
      <span className="hex-cell hex-5 glow" />
      <span className="hex-cell hex-6" />
      <span className="hex-cell hex-7" />
      <span className="hex-cell hex-8" />
      <span className="hex-cell hex-9 glow" />
    </div>

    <div className="relative z-10 mx-auto h-56 w-full overflow-hidden rounded-xl border border-primary/40 bg-black/20">
      <img src={profile.image} alt={profile.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
    </div>
    <h4 className="relative z-10 mt-5 text-lg md:text-xl font-semibold text-white">{profile.name}</h4>
    {profile.role ? <p className="relative z-10 mt-1 text-sm text-primary/90">{profile.role}</p> : null}
  </article>
);

const SectionBlock = ({
  title,
  profiles,
}: {
  title: string;
  profiles: Profile[];
}) => (
  <div className="space-y-5">
    <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wide text-center">{title}</h3>
    <div className="flex flex-wrap items-stretch justify-center gap-6">
      {profiles.map((profile) => (
        <ProfileCard key={profile.name} profile={profile} />
      ))}
    </div>
  </div>
);

const OrganizingCommitteeSection = () => {
  return (
    <section id="organizing-committee" className="relative py-24 px-4 bg-gradient-to-b from-[#100e1a] to-[#0a0612]">
      <div aria-hidden className="team-hex-grid-bg" />
      <div aria-hidden className="team-hex-grid-glow" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Organizing <span className="text-primary">Team</span>
          </h2>
          <p className="mt-4 text-white/65 max-w-3xl mx-auto text-sm md:text-base">
            Leadership and organizing committee guiding the event.
          </p>
        </motion.div>

        <SectionBlock title="Chief Patrons" profiles={chiefPatrons} />
        <SectionBlock title="Patron" profiles={patron} />
        <SectionBlock title="Convener" profiles={conveners} />
        <SectionBlock title="Co-Conveners" profiles={coConveners} />
        <SectionBlock title="Organizers" profiles={organizers} />

        <div className="space-y-5">
          <h3 className="text-xl md:text-2xl text-center font-bold text-white uppercase tracking-wide">
            Co-Organizers & Organizing Committee
          </h3>
          <div className="flex flex-wrap items-stretch justify-center gap-6">
            {committeeProfiles.map((profile) => (
              <ProfileCard key={profile.name} profile={profile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrganizingCommitteeSection;