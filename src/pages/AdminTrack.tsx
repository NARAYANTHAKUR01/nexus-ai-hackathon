import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

type ProblemGroup = {
  title: string;
  countLabel: string;
  items: string[];
};

const problemGroups: ProblemGroup[] = [
  {
    title: "University",
    countLabel: "(1)",
    items: ["AI-Based Early Warning System for Predicting University Student Dropout and Academic Failure"],
  },
  {
    title: "Agriculture",
    countLabel: "(2)",
    items: [
      "AI-Powered Real-Time Crop Disease Detection Using Smartphone Images",
      "Data-Driven Precision Irrigation Optimization for Smallholder Farmers",
    ],
  },
  {
    title: "Medical",
    countLabel: "(2)",
    items: [
      "Automated Tuberculosis Screening System Using Chest X-Ray Image Analysis",
      "IoT-Based Remote Patient Monitoring System for Rural Healthcare Facilities",
    ],
  },
  {
    title: "Other Sectors",
    countLabel: "(5)",
    items: [
      "AI-Based Real-Time Helmet and Traffic Violation Detection System Using CCTV",
      "Computer Vision-Based Automated Waste Segregation for Smart Cities",
      "Urban Flood Prediction and Early Warning System Using Weather and Drainage Data",
      "AI-Based Road Damage and Pothole Detection System Using Vehicle-Mounted Cameras",
      "Intelligent Public Transport Route Optimization Using Passenger Demand Data",
    ],
  },
];

const AdminTrack = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute top-40 -right-16 h-64 w-64 rounded-full bg-accent/10 blur-[130px]" />
      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-4 pt-24 pb-14">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-secondary/30 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/35 hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to homepage
        </Link>

        <section className="rounded-3xl border border-primary/25 bg-[linear-gradient(145deg,rgba(18,18,24,0.86),rgba(10,10,14,0.92))] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Admin</p>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">Track Problem Statements</h1>
          <p className="text-muted-foreground mb-8">Tentative themes and statements.</p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {problemGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-white/10 bg-secondary/45 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
              >
                <h2 className="text-lg font-display font-semibold text-primary mb-3">
                  {group.title} {group.countLabel}
                </h2>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminTrack;
