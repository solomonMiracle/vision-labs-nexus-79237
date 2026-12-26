import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { EvidenceStory } from "@/components/ui/evidence-impact";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Boxes, Cpu, Activity, Layers, GitBranch, Gauge, ArrowRight } from "lucide-react";

const capabilities = [
  { icon: Layers, title: "Systems Mirroring", description: "Research into architectures that mirror physical assets, operations, and processes as live digital representations." },
  { icon: Activity, title: "Real-Time Telemetry", description: "Exploring ingestion of sensor and operational signals to keep digital mirrors synchronised with their physical counterparts." },
  { icon: Cpu, title: "Simulation & Scenario", description: "Researching simulation engines for what-if analysis, capacity planning, and operational stress testing." },
  { icon: GitBranch, title: "Agentic Operations", description: "Investigating agentic systems that can plan and recommend interventions within twin-based environments." },
  { icon: Gauge, title: "Performance Intelligence", description: "Building analytical layers on twin data for KPI tracking, anomaly detection, and predictive maintenance research." },
  { icon: Boxes, title: "Sector Adaptability", description: "Investigating digital models for low-carbon construction materials, agricultural monitoring, energy and environmental assets." },
];

const Page = () => (
  <>
    <Helmet>
      <title>Digital Twin Platform | VizionMinds</title>
      <meta name="description" content="Researching digital twin architectures that mirror physical and operational systems for simulation and decision support." />
      <link rel="canonical" href="https://www.viziontechnology.com/platforms/digital-twin" />
      <meta property="og:title" content="Digital Twin Platform | VizionMinds" />
      <meta property="og:description" content="Researching digital twin architectures that mirror physical and operational systems for simulation and decision support." />
      <meta property="og:url" content="https://www.viziontechnology.com/platforms/digital-twin" />
    </Helmet>
  <div className="min-h-screen bg-background">
    <Navigation />
      <CinematicJourney showRail={false} continuous>
    <section className="relative pt-32 pb-20 border-b border-border/40 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-25">
          <source src="/hero-tech-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/60 to-background" />
      </div>
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <Link to="/platforms" className="text-[11px] tracking-[0.4em] uppercase text-foreground/75 hover:text-primary transition-colors">
          ← Platforms
        </Link>
        <div className="max-w-4xl mt-8">
          <Badge variant="outline" className="mb-6 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
            In Development · R&D
          </Badge>
          <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
            Digital
            <br />
            <span className="text-primary">Twin</span> Platform.
          </h1>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
            Research into sensor-fed digital representations of materials, assets and environments. Multi-agent AI uses these models to test a decision virtually before it is made physically, with applications in construction materials, crops and operational systems.
          </p>
        </div>
      </div>
    </section>

    <CinematicScene id="page-scene-1" image="/cinematic-software.webp" side="right"><div className="marketing-scene-inner"><section id="evidence" className="py-20 md:py-28 scroll-mt-16"><EvidenceStory detail /></section></div></CinematicScene>
    <CinematicScene id="page-scene-2" image="/cinematic-engineering.webp" side="left"><div className="marketing-scene-inner"><section className="py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <Badge variant="outline" className="mb-4 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
              Research Capabilities
            </Badge>
            <h2 className="font-display text-3xl md:text-5xl font-bold">Capability surface.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/40">
            {capabilities.map((c) => (
              <div key={c.title} className="bg-background p-8 space-y-4 hover:bg-background/60 transition-colors">
                <c.icon className="w-8 h-8 text-primary" />
                <h3 className="font-display text-xl font-bold">{c.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section></div></CinematicScene>

    <CinematicScene id="page-scene-3" image="/cinematic-twin.webp" side="right"><div className="marketing-scene-inner"><section className="py-20 md:py-28 border-t border-border/40">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-display text-3xl md:text-5xl font-bold">Explore a collaboration</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            We welcome research partnerships from organisations with operational complexity that could benefit from
            twin-based intelligence.
          </p>
          <Button asChild size="lg" className="rounded-none px-10 py-6 text-[11px] tracking-[0.4em] uppercase">
            <Link to="/contact">
              Start a Conversation <ArrowRight className="ml-3 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section></div></CinematicScene>

    <CinematicScene id="page-connect" image="/cinematic-factory.webp" footer><Footer /></CinematicScene>
      </CinematicJourney>
  </div>
  </>
);

export default Page;
