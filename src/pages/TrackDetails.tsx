import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { tracks } from "@/data/tracks";
import Navbar from "@/components/Navbar";

const TrackDetails = () => {
  const { trackId } = useParams();
  const track = tracks.find((item) => item.id === trackId);

  if (!track) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-28 text-center">
          <h1 className="text-3xl font-display font-bold mb-4">Track not found</h1>
          <Link to="/" className="text-primary font-semibold hover:underline">
            Back to homepage
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-28">
        <Link to="/#tracks" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft size={16} />
          Back to tracks
        </Link>

        <div className="glass rounded-2xl p-6 md:p-10 border-primary/30">
          <img src={track.image} alt={track.name} className="h-44 w-full object-contain rounded-xl bg-secondary/60 p-4 mb-8" />

          <div className="flex items-center gap-3 mb-4">
            <track.icon size={24} className="text-primary" />
            <h1 className="text-2xl md:text-4xl font-display font-bold">{track.name}</h1>
          </div>

          <p className="text-lg text-muted-foreground mb-4">{track.desc}</p>
          <p className="text-base text-muted-foreground leading-relaxed">{track.longDesc}</p>
        </div>
      </main>
    </div>
  );
};

export default TrackDetails;
