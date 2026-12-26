import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Satellite, Boxes, Leaf, Stethoscope, Landmark, FlaskConical } from "lucide-react";

const platforms = [
  {
    name: "Analytical Intelligence Platform",
    slug: "/platforms/analytical-intelligence",
    icon: BarChart3,
    tagline: "Sophisticated analytical infrastructure",
    description:
      "A research initiative engineering a unified analytical platform for enterprise data, decision intelligence, and agentic reasoning across operational domains.",
    status: "In Development",
  },
  {
    name: "Space Intelligence Platform",
    slug: "/platforms/space-intelligence",
    icon: Satellite,
    tagline: "Geospatial and Earth observation intelligence",
    description:
      "Applied research into satellite-derived analytics, change detection, and location intelligence, building toward a platform for institutional and enterprise users.",
    status: "In Development",
  },
  {
    name: "Digital Twin Platform",
    slug: "/platforms/digital-twin",
    icon: Boxes,
    tagline: "Simulated systems and operational mirrors",
    description:
      "Researching digital twin architectures that mirror physical and operational systems for monitoring, simulation, and decision support across critical sectors.",
    status: "In Development",
  },
];

const initiatives = [
  { icon: Landmark, name: "VizionResilience", focus: "Multi-agent causal reasoning for network fault diagnosis and coordinated recovery across vendors." },
  { icon: FlaskConical, name: "Through-material RF imaging", focus: "Radar and AI reconstruction to investigate objects and defects inside walls, structures and composites." },
  { icon: Leaf, name: "Self-powered sensor nodes", focus: "Piezoelectric and pico-hydro harvesting with AI power management for low-power sensing." },
  { icon: Satellite, name: "Cross-medium communication", focus: "Research into data links through water, soil and concrete for buried and underwater infrastructure." },
  { icon: Boxes, name: "Materials and crop twins", focus: "Sensor-fed digital modelling for low-carbon construction materials and agricultural monitoring." },
  { icon: Stethoscope, name: "AI-assisted X-ray inspection", focus: "Applied computer vision research to highlight anomalies and support inspection operators." },
  { icon: FlaskConical, name: "Smart wearable sensing", focus: "Applied engineering in flexible sensors and textile antennas for movement and environmental monitoring." },
  { icon: Satellite, name: "Autonomous aerial systems", focus: "Planned research in drone-based environmental sensing and inspection; flight validation pending." },
  { icon: Leaf, name: "Renewable energy systems", focus: "Development direction in intelligent renewable-energy monitoring and energy harvesting." },
  { icon: FlaskConical, name: "Electronics and chip development", focus: "Planned development in PCB design, embedded electronics and chip architecture research." },
  { icon: Boxes, name: "Inspection micro-robotics", focus: "Applied engineering in small vision-guided systems for confined or hazardous environments." }
];

const Platforms = () => {
  return (
    <>
      <Helmet>
        <title>Technologies and Products · VizionMinds</title>
        <meta name="description" content="Explore our developing technologies in autonomous AI, RF imaging, resilient networks and digital twins." />
        <link rel="canonical" href="https://www.viziontechnology.com/platforms" />
        <meta property="og:title" content="Technologies and Products · VizionMinds" />
        <meta property="og:description" content="Explore our developing technologies in autonomous AI, RF imaging, resilient networks and digital twins." />
        <meta property="og:url" content="https://www.viziontechnology.com/platforms" />
      </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />
      <CinematicJourney showRail={false} continuous>

      {/* Hero */}
      <section className="relative pt-32 pb-20 border-b border-border/40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-25">
            <source src="/hero-tech-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        </div>
        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-6 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
              Platforms
            </Badge>
            <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
              From research to
              <br />
              <span className="text-primary">working technology.</span>
            </h1>
            <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
              Our platforms and engineering initiatives apply multi-agent intelligence to research, sensing and connectivity. They remain in development and are not released products.
            </p>
          </div>
        </div>
      </section>

      {/* Platforms list */}
      <CinematicScene id="page-scene-1" image="/cinematic-twin.webp" side="right"><div className="marketing-scene-inner"><section className="py-20 md:py-28">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto space-y-4">
              {platforms.map((p, i) => {
                const isExternal = (p as any).external;
                const inner = (
                  <div className="group grid md:grid-cols-12 gap-6 p-8 md:p-10 border border-border/40 hover:border-primary/50 transition-colors bg-background/40">
                    <div className="md:col-span-1 flex md:flex-col items-center md:items-start gap-3 text-[10px] tracking-[0.4em] uppercase text-foreground/70">
                      <span>0{i + 1}</span>
                    </div>
                    <div className="md:col-span-2">
                      <p.icon className="w-10 h-10 text-primary" />
                    </div>
                    <div className="md:col-span-7 space-y-3">
                      <span className={`inline-block text-[10px] tracking-[0.4em] uppercase px-2 py-1 border ${isExternal ? "text-primary bg-primary/10 border-primary/50" : "text-primary/80 border-primary/30"}`}>
                        {p.status}
                      </span>
                      <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight group-hover:text-primary transition-colors">
                        {p.name}
                      </h2>
                      <p className="text-sm text-foreground/60 italic">{p.tagline}</p>
                      <p className="text-foreground/70 leading-relaxed">{p.description}</p>
                      {isExternal && (
                        <p className="text-xs text-primary/80 font-mono uppercase tracking-widest pt-2">
                          Beta testing is open. Share your experience with our team.
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2 flex md:justify-end items-start">
                      <ArrowUpRight className="w-8 h-8 text-foreground/70 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </div>
                  </div>
                );
                return (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    {isExternal ? (
                      <a href={p.slug} target="_blank" rel="noopener noreferrer">{inner}</a>
                    ) : (
                      <Link to={p.slug}>{inner}</Link>
                    )}
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section></div></CinematicScene>

      {/* Technology Directions */}
      <CinematicScene id="page-scene-2" image="/cinematic-research.webp" side="left"><div className="marketing-scene-inner"><section className="py-20 md:py-28 border-t border-border/40">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 max-w-2xl">
              <Badge variant="outline" className="mb-4 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
                Technology Directions
              </Badge>
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
                Built on our core.
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                Alongside our software platforms, we are exploring autonomous network resilience and RF engineering applications. These directions remain in development, without confirmed pilot or product milestones.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {initiatives.map((init) => (
                <div
                  key={init.name}
                  className="p-8 border border-border/40 hover:border-primary/40 transition-colors bg-background/40 space-y-4"
                >
                  <init.icon className="w-8 h-8 text-primary" />
                  <h3 className="font-display text-xl font-bold">{init.name}</h3>
                  <p className="text-sm text-foreground/60">{init.focus}</p>
                  <span className="inline-block text-[10px] tracking-[0.4em] uppercase text-foreground/70 pt-2 border-t border-border/40 w-full">
                    In Development
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section></div></CinematicScene>

      <CinematicScene id="page-connect" image="/cinematic-factory.webp" footer><Footer /></CinematicScene>
      </CinematicJourney>
    </div>
  </>
  );
};

export default Platforms;
