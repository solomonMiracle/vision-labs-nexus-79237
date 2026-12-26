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

        <div className="opening-slide">
          <div className="opening-slide-copy">
            <p className="opening-slide-kicker">VizionMinds Technology Group <span>Deep Tech R&amp;D</span></p>
            <h1 className="opening-slide-title">Autonomous<br />intelligence.</h1>
            <p className="opening-slide-lead">For resilient sensing and connectivity. We develop multi-agent AI with RF, radar and network engineering to diagnose faults and coordinate recovery.</p>
            <div className="opening-slide-actions">
              <Link to="/platforms" className="opening-slide-primary">See our technology <ArrowRight size={17} /></Link>
              <Link to="/contact" className="opening-slide-secondary">Partner with us <ArrowUpRight size={16} /></Link>
            </div>
            <a href="#projects-evidence" className="opening-slide-evidence">Projects &amp; evidence <ArrowUpRight size={14} /></a>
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
