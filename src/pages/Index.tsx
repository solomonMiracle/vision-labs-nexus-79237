import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { PhysicalTechnologyFilm, type FilmKind } from "@/components/ui/physical-technology-film";
import { CinematicHeroExperience } from "@/components/ui/cinematic-hero-experience";
import "./home-editorial.css";

const homepageFilms: FilmKind[] = ["drone", "energy", "satellite"];


const Index = () => {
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
    <div className="min-h-screen bg-background heritage-home">
      <Navigation />
      
      {/* Hero Section — cinematic N.JEY-inspired */}
      <main id="main-content"><CinematicJourney continuous calm>
      <CinematicHeroExperience original={false} calm>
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
            <div><p className="home-kicker">Technology platforms</p><h2 className="home-heading">Research.<span>Made practical.</span></h2></div>
            <p className="home-lead">Research-led systems connecting physical assets, intelligent software and spatial information.</p>
          </div>
          <Link className="heritage-flagship" to="/platforms/digital-twin">
            <div className="heritage-flagship-copy">
              <p className="home-kicker">Flagship research platform · Prototype development</p>
              <h3>Digital Twin</h3>
              <p>Sensor-fed models for monitoring, simulation and operational decisions.</p>
              <span className="home-text-link">Explore Digital Twin</span>
            </div>
            <div className="heritage-flagship-visual"><img src="/cinematic-twin.webp" loading="lazy" decoding="async" alt="Concept visualisation of an industrial digital twin" width={1360} height={768}/><span>Concept visualisation</span></div>
          </Link>
          <div className="home-list">
            {[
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
      </CinematicJourney></main>
    </div>
  </>
  );
};

export default Index;
