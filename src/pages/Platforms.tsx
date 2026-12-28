import { MotionRouteHero } from "@/components/ui/motion-route-hero";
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
              <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Technologies and Products · VizionMinds" />
        <meta name="twitter:description" content="Explore our developing technologies in autonomous AI, RF imaging, resilient networks and digital twins." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />
      <CinematicJourney showRail={false} continuous>

      {/* Hero */}
      <MotionRouteHero eyebrow="Platforms in development" title="From research" accent="to working technology." description="Our technology platforms bring together research in multi-agent intelligence, sensing and connectivity. Each platform page describes its current stage." image="/cinematic-command.webp" label="Connected systems · Concept visualisation" actions={[{label:"Explore our platforms",href:"#page-scene-1"},{label:"Discuss a collaboration",href:"/contact"}]}/>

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
                    initial={false}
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

      <CinematicScene id="page-scene-2"><div className="marketing-scene-inner"><section className="py-16 md:py-20 border-t border-border/40"><div className="container mx-auto px-6 md:px-12 lg:px-20"><div className="max-w-3xl">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-5">Explore the research behind our technology.</h2>
        <p className="text-foreground/75 text-base leading-relaxed mb-7">Our engineering practice combines autonomous intelligence, resilient networks, RF and sensing. Learn more about our research or discuss a practical challenge.</p>
        <Link to="/research" className="inline-flex text-primary border-b border-primary/60 pb-2">Explore research</Link>
      </div></div></section></div></CinematicScene>
      <CinematicScene id="page-connect" image="/cinematic-factory.webp" footer><Footer /></CinematicScene>
      </CinematicJourney>
    </div>
  </>
  );
};

export default Platforms;
