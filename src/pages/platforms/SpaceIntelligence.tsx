import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { PhysicalTechnologyFilm, spaceFilms } from "@/components/ui/physical-technology-film";
import { motion } from "framer-motion";
import { Satellite, Globe, Database, MapPin, LineChart, Radar, ArrowRight } from "lucide-react";

const capabilities = [
  { icon: Satellite, title: "Satellite Data Ingestion", description: "Research into multi-source satellite data acquisition pipelines for continuous Earth observation." },
  { icon: Globe, title: "Global Coverage Modelling", description: "Exploring scalable coverage architectures for high-resolution geospatial intelligence." },
  { icon: Database, title: "AI Analysis Layer", description: "Investigating machine learning approaches for pattern recognition and predictive geospatial insight." },
  { icon: MapPin, title: "Location Intelligence", description: "Designing spatial analysis primitives for strategic and operational decision support." },
  { icon: Radar, title: "Change Detection", description: "Researching detection of environmental, infrastructure, and land-use change over time." },
  { icon: LineChart, title: "Reporting & Visualisation", description: "Prototyping reporting layers and dashboards for institutional and enterprise consumption." },
];

const Page = () => (
  <>
    <Helmet>
      <title>Space Intelligence Platform | VizionMinds</title>
      <meta name="description" content="Applied research in satellite-derived analytics, change detection, and geospatial intelligence for institutional use." />
      <link rel="canonical" href="https://www.viziontechnology.com/platforms/space-intelligence" />
      <meta property="og:title" content="Space Intelligence Platform | VizionMinds" />
      <meta property="og:description" content="Applied research in satellite-derived analytics, change detection, and geospatial intelligence for institutional use." />
      <meta property="og:url" content="https://www.viziontechnology.com/platforms/space-intelligence" />
    </Helmet>
  <div className="min-h-screen bg-background">
    <Navigation />
      <CinematicJourney showRail={false} continuous>

    <section className="relative pt-32 pb-20 border-b border-border/40 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-30">
          <source src="/space-hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/60 to-background" />
      </div>
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <Link to="/platforms" className="text-[11px] tracking-[0.4em] uppercase text-foreground/75 hover:text-primary transition-colors">
          ← Platforms
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mt-8"
        >
          <Badge variant="outline" className="mb-6 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
            In Development · R&D
          </Badge>
          <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
            Space
            <br />
            <span className="text-primary">Intelligence</span> Platform.
          </h1>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
            An application of our sensing and analytical research. We are exploring satellite-derived data, AI analysis and geospatial reporting for agricultural and infrastructure monitoring. The platform remains in development.
          </p>
        </motion.div>
      </div>
    </section>

    <PhysicalTechnologyFilm id="space-assembly" kinds={spaceFilms} />
    <CinematicScene id="page-scene-1" image="/cinematic-orbital.webp" film="satellite" side="right"><div className="marketing-scene-inner"><section className="py-20 md:py-28">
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

    <CinematicScene id="page-scene-2" image="/cinematic-research.webp" side="left"><div className="marketing-scene-inner"><section className="py-20 md:py-28 border-t border-border/40">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-display text-3xl md:text-5xl font-bold">Partner on the research</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Institutional and enterprise partners with geospatial use cases are invited to engage with us on
            applied research and pilots.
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
