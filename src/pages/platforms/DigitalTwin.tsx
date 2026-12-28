import { LogisticsStory } from "@/components/ui/logistics-story";
import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { EvidenceStory } from "@/components/ui/evidence-impact";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ENGINEERING_NAME, ENGINEERING_SANDBOX, ENGINEERING_REQUEST_ROUTE, ENGINEERING_QUICKSTART } from "@/lib/engineering-beta";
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
      <title>VizionMinds Engineering | Sandbox and Digital Twins</title>
      <meta name="description" content="Explore the VizionMinds Engineering Sandbox, its digital twin research and free invitation-only prototype testing." />
      <link rel="canonical" href="https://www.viziontechnology.com/platforms/digital-twin" />
      <meta property="og:title" content="VizionMinds Engineering | Sandbox and Digital Twins" />
      <meta property="og:description" content="Explore the VizionMinds Engineering Sandbox, its digital twin research and free invitation-only prototype testing." />
      <meta property="og:url" content="https://www.viziontechnology.com/platforms/digital-twin" />
            <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Digital Twin Platform | VizionMinds" />
        <meta name="twitter:description" content="Researching digital twin architectures that mirror physical and operational systems for simulation and decision support." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
  <div className="min-h-screen bg-background">
    <Navigation />
      <CinematicJourney showRail={false} continuous>
    <LogisticsStory>
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <Link to="/platforms" className="text-[11px] tracking-[0.4em] uppercase text-foreground/75 hover:text-primary transition-colors">
          ← Platforms
        </Link>
        <div className="max-w-4xl mt-8">
          <Badge variant="outline" className="mb-6 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
            Prototype beta · Free by invitation
          </Badge>
          <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
            VizionMinds <span className="text-primary">Engineering</span>.
          </h1>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
            A browser-based Sandbox for digital twins, robotics, electronics design and fabrication review. The wider research programme explores how sensor-fed models can represent materials, assets and environments.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><Link to={ENGINEERING_REQUEST_ROUTE}>Request free access</Link></Button>
            <Button asChild variant="outline"><a href={ENGINEERING_SANDBOX}>Open the Sandbox</a></Button>
          </div>
        </div>
      </div>
    </LogisticsStory>

    <CinematicScene id="engineering-files" image="/cinematic-twin.webp" side="left">
      <div className="marketing-scene-inner">
        <section className="container mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24" aria-labelledby="engineering-files-title">
          <Badge variant="outline" className="mb-4 border-primary/40 uppercase tracking-widest">Tester resources</Badge>
          <h2 id="engineering-files-title" className="font-display text-3xl md:text-5xl font-bold">Engineering files</h2>
          <p className="mt-4 max-w-2xl text-foreground/75">Download the quickstart for {ENGINEERING_NAME}. If you have an invitation, sign in with the same email address. This release is for testing, not live equipment control or manufacturing orders.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild><a href={ENGINEERING_QUICKSTART} download>Download tester quickstart</a></Button>
            <Button asChild variant="outline"><a href={ENGINEERING_SANDBOX}>Open the private Sandbox</a></Button>
            <Button asChild variant="ghost"><Link to={ENGINEERING_REQUEST_ROUTE}>Request an invitation</Link></Button>
          </div>
        </section>
      </div>
    </CinematicScene>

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
