import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { PhysicalTechnologyFilm, type FilmKind } from "@/components/ui/physical-technology-film";
import { CinematicHeroExperience } from "@/components/ui/cinematic-hero-experience";
import "./home-editorial.css";

const homepageFilms: FilmKind[] = ["drone", "energy", "satellite"];


const Index = () => {
  // Private preview comparison: ?hero=original restores the unmodified hero.
  const showOriginalHero = new URLSearchParams(window.location.search).get("hero") === "original";
  return (
    <>
      <Helmet>
        <title>VizionMinds · Autonomous AI for Resilient Systems</title>
        <meta name="description" content="UK deep tech company building multi-agent AI that helps networks and sensing systems diagnose problems and recover on their own." />
        <link rel="canonical" href="https://www.viziontechnology.com/" />
        <meta property="og:title" content="VizionMinds · Autonomous AI for Resilient Systems" />
        <meta property="og:description" content="UK deep tech company building multi-agent AI that helps networks and sensing systems diagnose problems and recover on their own." />
        <meta property="og:url" content="https://www.viziontechnology.com/" />
      </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section — cinematic N.JEY-inspired */}
      <CinematicJourney continuous calm>
      <CinematicHeroExperience original={showOriginalHero} calm>
        {/* Background video — original retained for direct comparison. */}
        {showOriginalHero ? <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-55"
          >
            <source src="/hero-main-video.mp4" type="video/mp4" />
          </video>
          {/* Cinematic gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background)/0.75)_100%)]" />
        </div> : null}

        {/* Annotation labels — top right */}
        {showOriginalHero && <div className="hidden lg:flex absolute top-32 right-20 z-20 items-center gap-3">
          <div className="h-px w-16 bg-primary/70" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-foreground/70 font-medium">
            Artificial Intelligence
          </span>
        </div>}

        {/* Annotation labels — mid right */}
        {showOriginalHero && <div className="hidden lg:flex absolute bottom-56 right-[28%] z-20 items-center gap-3">
          <div className="h-px w-12 bg-primary/70" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-foreground/70 font-medium">
            Agentic Systems
          </span>
        </div>}

        {/* Vertical social rail */}
        {showOriginalHero && <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 flex-col gap-7 text-[10px] tracking-[0.3em] uppercase text-foreground/75">
          {["Li", "Tw", "Gh", "Be"].map((s) => (
            <a key={s} href="#" className="hover:text-primary transition-colors">
              {s}
            </a>
          ))}
        </div>}

        {/* Left tick marks */}
        <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 flex-col gap-2">
          <div className="w-5 h-px bg-primary" />
          <div className="w-2 h-px bg-foreground/40" />
          <div className="w-3 h-px bg-foreground/40" />
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 pt-28 pb-32">
          <div className="max-w-5xl">
            {/* Eyebrow */}
            <motion.div
              className="flex items-center gap-4 mb-8"
              initial={showOriginalHero ? { opacity: 0, x: -20 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-[11px] tracking-[0.45em] uppercase text-foreground/70 font-medium">
                VizionMinds Technology Group · Deep Tech R&D
              </span>
            </motion.div>

            {/* Massive cinematic headline with accent block on V */}
            <motion.h1
              className="font-display font-bold tracking-tight leading-[0.9] mb-10 text-6xl md:text-8xl lg:text-[8.5rem]"
              initial={showOriginalHero ? { opacity: 0, y: 30 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="sr-only">VizionMinds: Autonomous intelligence for resilient sensing and connectivity</span>
              <img src="/vizionminds-brand-dark.webp" alt="" width={1100} height={343} className="heritage-hero-logo" aria-hidden="true" />
            </motion.h1>

            {/* Subline with left rule */}
            <motion.div
              className="flex items-start gap-4 max-w-xl mb-14"
              initial={showOriginalHero ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-px h-16 bg-primary mt-1 shrink-0" />
              <p className="text-sm md:text-base text-foreground/70 leading-relaxed font-light">
                Autonomous intelligence for resilient sensing and connectivity. Networks fail, sensors drift and infrastructure ages. We develop multi-agent AI to find the cause and coordinate recovery, combining it with RF, radar and network engineering.
              </p>
            </motion.div>

            {/* Squared CTAs */}
            <motion.div
              initial={showOriginalHero ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-wrap items-center gap-2"
            >
              <Link
                to="/platforms"
               className="group inline-flex items-center justify-center px-12 py-5 bg-primary text-primary-foreground hover:bg-primary/90 text-[11px] tracking-[0.4em] uppercase font-medium transition-all duration-300"
              >
                See our technology
                <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-10 py-5 text-foreground/60 hover:text-foreground text-[11px] tracking-[0.4em] uppercase font-medium transition-colors"
              >
                Partner with us
              </Link>
              <a href="#projects-evidence" className="inline-flex items-center gap-2 px-4 py-4 text-white bg-[#080c12]/90 border border-primary/40 text-[11px] tracking-[0.16em] uppercase font-medium hover:border-primary">Projects &amp; evidence <ArrowUpRight className="w-4 h-4"/></a>
            </motion.div>
          </div>
        </div>

        {/* Bottom info cards — TECHNOLOGY / INNOVATION */}
        {showOriginalHero && <motion.div
          className="absolute bottom-0 right-0 z-10 hidden md:grid grid-cols-2 max-w-3xl w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {[
            {
              label: "Technology",
              text: "Multi-agent causal reasoning: agents that investigate faults, explain causes and coordinate a response.",
            },
            {
              label: "Innovation",
              text: "RF, radar and network engineering developed by teams in the United Kingdom and Nigeria.",
            },
          ].map((card) => (
            <div
              key={card.label}
              className="border-l border-t border-foreground/10 bg-background/85 p-6 lg:p-8"
            >
              <h3 className="text-[11px] tracking-[0.4em] uppercase text-foreground font-semibold mb-3">
                {card.label}
              </h3>
              <p className="text-xs text-foreground/60 leading-relaxed font-light">
                {card.text}
              </p>
            </div>
          ))}
        </motion.div>}
      </CinematicHeroExperience>


      <CinematicScene id="research">
        <div className="home-editorial">
          <div className="home-intro">
            <div>
              <p className="home-kicker">What we do</p>
              <h2 className="home-heading">AI and engineering,<span>one technical core.</span></h2>
            </div>
            <p className="home-lead">We combine autonomous intelligence with physical engineering to help connected systems sense, understand and recover from faults.</p>
          </div>
          <div className="home-columns" id="capabilities">
            <article><h3>AI &amp; software</h3><p>Agentic systems, application development, explainable reasoning and autonomous decision support.</p></article>
            <article><h3>Electronics &amp; sensing</h3><p>RF, radar, embedded systems, chip-development research and resilient communications.</p></article>
            <article><h3>Applied engineering</h3><p>Digital twins, drones, renewable energy and space intelligence.</p></article>
          </div>
          <div className="home-quiet-link" id="engineering"><Link to="/services">Explore our engineering capabilities</Link></div>
          <div className="home-research-invitation">
            <div><h3>The future begins with better questions.</h3><p>Explore our research questions or propose a challenge of your own.</p></div>
            <div className="home-research-links"><Link className="home-text-link" to="/research">Explore our research</Link><Link className="home-research-button" to="/research#propose">Propose a challenge</Link></div>
          </div>
        </div>
      </CinematicScene>

      <PhysicalTechnologyFilm kinds={homepageFilms} compact />

      <CinematicScene id="build">
        <div className="home-editorial">
          <div className="home-intro">
            <div><p className="home-kicker">Platforms in development</p><h2 className="home-heading">Research.<span>Made practical.</span></h2></div>
            <p className="home-lead">Three technology initiatives bring our engineering research into software and physical systems. Each is in development.</p>
          </div>
          <div className="home-list">
            {[
              ["Digital Twin", "Sensor-fed models for monitoring, simulation and operational decisions.", "/platforms/digital-twin"],
              ["Analytical Intelligence", "Agentic reasoning and explainable decision support.", "/platforms/analytical-intelligence"],
              ["Space Intelligence", "Geospatial data, Earth observation and connected systems.", "/platforms/space-intelligence"],
            ].map(([name,desc,href])=><Link className="home-list-row" key={name} to={href}><h3>{name}</h3><p>{desc}</p><span className="home-row-action">Explore</span></Link>)}
          </div>
        </div>
      </CinematicScene>

      <CinematicScene id="projects-evidence">
        <div className="home-editorial">
          <div className="home-intro">
            <div><p className="home-kicker">Projects &amp; evidence</p><h2 className="home-heading">Engineering<span>with evidence.</span></h2></div>
            <p className="home-lead">We distinguish research, software testing and physical validation so progress is clear.</p>
          </div>
          <div className="home-evidence" id="validation">
            <div>
              <p className="home-kicker">Digital Twin · In development</p>
              <h3>Connecting physical systems with digital intelligence.</h3>
              <Link className="home-text-link" to="/platforms/digital-twin#evidence">Explore the project</Link>
            </div>
            <dl><div><dt>Current status</dt><dd>Phone-link software testing reported; physical device trial pending.</dd></div><div><dt>Next milestone</dt><dd>Connect physical sensors, record telemetry and validate stale-data detection.</dd></div></dl>
          </div>
          <div className="home-workshop"><div><h3>Build a Live Digital Twin</h3><p>Proposed practical workshop for universities, bootcamps and innovation hubs.</p></div><Link className="home-text-link" to="/contact?workshop=1">Enquire about a pilot</Link></div>
        </div>
      </CinematicScene>

      <CinematicScene id="impact">
        <div className="home-editorial">
          <div className="home-intro">
            <div><p className="home-kicker">Education, enterprise &amp; collaboration</p><h2 className="home-heading">Innovation with<span>real-world purpose.</span></h2></div>
            <p className="home-lead">Developing research talent, connecting innovators and creating pathways from knowledge to enterprise.</p>
          </div>
          <div className="home-list">
            {[
              ["Enterprise 360", "Supporting planned student enterprise and bootcamp activities.", "/impact#community"],
              ["Research collaborations", "Laboratory visits and discussions around engineering and renewable energy.", "/impact#research-photos"],
              ["VX International", "Technology and enterprise convening.", "/impact#vx-international"],
              ["ASSET VIZION Alliance", "An international research and innovation network.", "/impact#asset-vizion-alliance"],
            ].map(([name,desc,href])=><Link className="home-list-row" key={name} to={href}><h3>{name}</h3><p>{desc}</p><span className="home-row-action">Explore</span></Link>)}
          </div>
          <div className="home-quiet-link" id="mission"><Link to="/about">About the technology group</Link></div>
        </div>
      </CinematicScene>

      <CinematicScene id="connect" footer><Footer compact /></CinematicScene>
      </CinematicJourney>
    </div>
  </>
  );
};

export default Index;
