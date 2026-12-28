import { NeuralPhysicsHero } from "@/components/ui/neural-physics-hero";
import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BarChart3, Database, Brain, Network, ShieldCheck, Workflow, ArrowRight } from "lucide-react";

const capabilities = [
  { icon: Database, title: "Unified Data Fabric", description: "Research into ingestion, semantic modelling, and lineage across distributed enterprise data sources." },
  { icon: Brain, title: "Agentic Reasoning Layer", description: "Exploring how specialised agents reason over structured data, investigate causes and recommend coordinated responses." },
  { icon: Workflow, title: "Decision Workflows", description: "Designing analyst-in-the-loop workflows where intelligence is operationalised, governed, and auditable." },
  { icon: Network, title: "Interoperable Architecture", description: "Building toward integration patterns with existing enterprise systems, warehouses, and BI tooling." },
  { icon: ShieldCheck, title: "Responsible Analytics", description: "Embedding governance, explainability, and access controls into the analytical core from the outset." },
  { icon: BarChart3, title: "Cross-Domain Models", description: "Researching reusable analytical primitives applicable across finance, operations, and sector verticals." },
];

const Page = () => (
  <>
    <Helmet>
      <title>Analytical Intelligence Platform | VizionMinds</title>
      <meta name="description" content="Research into a unified analytical platform for enterprise data, agentic reasoning, and governed decision workflows." />
      <link rel="canonical" href="https://www.viziontechnology.com/platforms/analytical-intelligence" />
      <meta property="og:title" content="Analytical Intelligence Platform | VizionMinds" />
      <meta property="og:description" content="Research into a unified analytical platform for enterprise data, agentic reasoning, and governed decision workflows." />
      <meta property="og:url" content="https://www.viziontechnology.com/platforms/analytical-intelligence" />
            <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Analytical Intelligence Platform | VizionMinds" />
        <meta name="twitter:description" content="Research into a unified analytical platform for enterprise data, agentic reasoning, and governed decision workflows." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
  <div className="min-h-screen bg-background">
    <Navigation />
      <CinematicJourney showRail={false} continuous>
    <NeuralPhysicsHero>
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <Link to="/platforms" className="text-[11px] tracking-[0.4em] uppercase text-foreground/75 hover:text-primary transition-colors">
          ← Platforms
        </Link>
        <div className="max-w-4xl mt-8">
          <Badge variant="outline" className="mb-6 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
            In Development · R&D
          </Badge>
          <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
            Analytical{" "}
            <br />
            <span className="text-primary">Intelligence</span>{" "}<br />Platform.
          </h1>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
            Research into multi-agent reasoning over enterprise and operational data. We are developing an analytical platform that connects evidence, causal diagnosis and governed decision workflows, with human oversight built in.
          </p>
        </div>
      </div>
    </NeuralPhysicsHero>

    <CinematicScene id="page-scene-1" image="/cinematic-engineering.webp" side="right"><div className="marketing-scene-inner"><section className="py-20 md:py-28">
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

    <CinematicScene id="page-scene-2" image="/cinematic-twin.webp" side="left"><div className="marketing-scene-inner"><section className="py-20 md:py-28 border-t border-border/40">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-display text-3xl md:text-5xl font-bold">Partner on the research</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            We collaborate with institutional partners on applied research, pilots, and design partnerships.
            Get in touch to discuss involvement.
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
