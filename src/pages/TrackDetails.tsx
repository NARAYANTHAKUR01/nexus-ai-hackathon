import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Sparkles, Target, Trophy } from "lucide-react";
import { tracks } from "@/data/tracks";
import Navbar from "@/components/Navbar";

const trackPlaybooks: Record<
  string,
  {
    focus: string[];
    stack: string[];
    deliverables: string[];
  }
> = {
  "ai-ml": {
    focus: ["Domain-specific copilots", "Multilingual AI workflows", "Recommendation or ranking systems"],
    stack: ["Python / Node.js", "Vector DB + RAG", "FastAPI / Express APIs"],
    deliverables: ["Functional prototype", "Inference + prompt strategy", "Impact and scalability narrative"],
  },
  "robotics-automation": {
    focus: ["Autonomous task pipelines", "Safety-first automation", "Sensor-assisted control loops"],
    stack: ["ROS / microcontrollers", "Computer vision", "Telemetry dashboards"],
    deliverables: ["Execution demo", "Control and fail-safe design", "Measured productivity gain"],
  },
  iot: {
    focus: ["Edge-to-cloud telemetry", "Predictive alerts", "Reliable device orchestration"],
    stack: ["MQTT / WebSockets", "Cloud data pipeline", "Realtime dashboard UI"],
    deliverables: ["Connected hardware/software demo", "Live monitoring view", "Alerting logic with thresholds"],
  },
  "cybersecurity-blockchain": {
    focus: ["Identity and trust", "Tamper-resistant records", "Fraud-resistant transaction flows"],
    stack: ["Secure auth patterns", "Smart contracts", "Audit and logging pipelines"],
    deliverables: ["Threat model", "Security-first architecture", "Verified transaction/use-case demo"],
  },
  "agri-health": {
    focus: ["Early diagnosis intelligence", "Field/clinic decision support", "Accessible user experiences"],
    stack: ["On-device inference", "Data annotation strategy", "Mobile-first interfaces"],
    deliverables: ["Practical prototype", "Real-user journey mapping", "Impact metrics for communities"],
  },
  "smart-cities": {
    focus: ["Urban efficiency systems", "Resource optimization", "Citizen-centric services"],
    stack: ["GIS/data integrations", "Optimization models", "Public dashboard experiences"],
    deliverables: ["City-scale solution blueprint", "Policy-aware assumptions", "Outcome simulation"],
  },
  "fintech-edtech": {
    focus: ["Inclusive finance/learning", "Adaptive experiences", "Secure digital operations"],
    stack: ["Personalization models", "Payments/auth APIs", "Analytics for progression"],
    deliverables: ["MVP with user flows", "Trust & compliance mindset", "Proof of measurable adoption"],
  },
  "open-tech": {
    focus: ["Bold problem selection", "Fast experimentation", "Clear user value"],
    stack: ["Any modern stack", "Rapid prototyping tooling", "Scalable architecture basics"],
    deliverables: ["End-to-end prototype", "Defined validation plan", "Strong product story"],
  },
};

const TrackDetails = () => {
  const { trackId } = useParams();
  const track = tracks.find((item) => item.id === trackId);
  const playbook =
    track && trackPlaybooks[track.id]
      ? trackPlaybooks[track.id]
      : {
          focus: ["Solve a real-world pain point", "Create clear user outcomes", "Build for feasibility and scale"],
          stack: ["Reliable frontend + backend", "Data and API integrations", "Deployment-ready architecture"],
          deliverables: ["Clickable/working demo", "Technical architecture", "Problem-solution validation"],
        };

  if (!track) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 pt-28 text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Track not found</h1>
          <Link to="/" className="text-primary font-semibold hover:underline">
            Back to homepage
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute top-40 -right-16 h-64 w-64 rounded-full bg-accent/10 blur-[130px]" />
      <Navbar />
      <main className="relative z-10 max-w-6xl mx-auto px-4 pt-24 pb-14">
        <Link to="/#tracks" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-secondary/30 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/35 hover:text-primary">
          <ArrowLeft size={16} />
          Back to tracks
        </Link>

        <section className="relative overflow-hidden rounded-3xl border border-primary/25 bg-[linear-gradient(145deg,rgba(18,18,24,0.86),rgba(10,10,14,0.92))] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] md:p-10">
          <div aria-hidden className="pointer-events-none absolute -top-20 -left-12 h-52 w-52 rounded-full bg-primary/10 blur-[90px]" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary mb-5">
                <Sparkles size={14} />
                Track Deep Dive
              </div>

              <div className="flex items-start gap-3 mb-4">
                <track.icon size={26} className="text-primary mt-1" />
                <h1 className="text-2xl md:text-4xl font-display font-bold leading-tight">{track.name}</h1>
              </div>

              <p className="text-lg text-muted-foreground mb-4">{track.desc}</p>
              <p className="text-base text-muted-foreground leading-relaxed">{track.longDesc}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary border border-border px-4 py-2 text-sm text-foreground/85">
                  <Target size={15} className="text-primary" />
                  Problem-first innovation
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary border border-border px-4 py-2 text-sm text-foreground/85">
                  <Trophy size={15} className="text-primary" />
                  Build + impact focus
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-secondary/50 p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
              <img src={track.image} alt={track.name} className="h-52 w-full object-contain rounded-xl bg-background/70 p-4" />

              <Link
                to="/"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-95 transition-opacity"
              >
                Continue to homepage
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-secondary/45 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
            <h2 className="text-lg font-display font-semibold text-primary mb-3">Problem Lens</h2>
            <ul className="space-y-2 text-sm text-foreground/80">
              {playbook.focus.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-white/10 bg-secondary/45 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
            <h2 className="text-lg font-display font-semibold text-primary mb-3">Suggested Stack</h2>
            <ul className="space-y-2 text-sm text-foreground/80">
              {playbook.stack.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-white/10 bg-secondary/45 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
            <h2 className="text-lg font-display font-semibold text-primary mb-3">Expected Deliverables</h2>
            <ul className="space-y-2 text-sm text-foreground/80">
              {playbook.deliverables.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
};

export default TrackDetails;
