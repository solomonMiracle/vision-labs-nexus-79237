import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Brain, GraduationCap, FlaskConical, ArrowRight, Plane, Sun, Cpu, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import "./services-editorial.css";

const services = [
  { icon: Brain, title: "Agentic and multi-agent AI", description: "Teams of specialised agents diagnose problems, plan responses and act within clear limits. Causal reasoning helps explain why something happened so people can check the decision.", deliverables: ["Network operations and decision-support agents", "Multi-agent orchestration with LangGraph and LangChain", "Causal inference and retrieval-augmented generation", "Human approval points, audit trails and evaluation"] },
  { icon: FlaskConical, title: "RF, radar and sensing", description: "Radio-frequency and radar engineering for through-material imaging and non-destructive testing. We investigate low-power sensor nodes that harvest energy from vibration and water flow.", deliverables: ["Radar imaging and NDT development", "RF front-end design", "Radar signal processing and AI reconstruction", "Piezoelectric and pico-hydro energy harvesting"] },
  { icon: Brain, title: "Next-generation networks", description: "Research into multi-agent causal reasoning for fault diagnosis and coordinated recovery across Open RAN, private 5G and cloud-native networks. Our 6G work is a research direction, not a deployed network offer.", deliverables: ["Autonomous network resilience research", "Private network architecture", "O-RAN interfaces and xApps", "Network digital twins"] },
  { icon: FlaskConical, title: "Digital twins and IoT", description: "Sensor-fed digital representations of materials, assets and environments. Agents use these models to explore decisions before they are made physically.", deliverables: ["Materials and agricultural modelling", "Physics-informed and data-driven models", "Predictive analytics", "Scenario simulation"] },
  { icon: Brain, title: "Computer vision", description: "Applied engineering in optical, thermal and X-ray imagery, with analysis close to the camera where appropriate.", deliverables: ["Detection, classification and measurement", "Automated inspection", "Anomaly detection", "Robotic guidance"] },
  { icon: GraduationCap, title: "Wearable technology", description: "Applied engineering that brings flexible materials, sensors and radio-frequency design into systems worn in the field.", deliverables: ["Flexible sensors", "Textile antennas", "Low-power wireless links", "Worker safety and monitoring research"] },
  { icon: Plane, title: "Drone technology", description: "Development direction for autonomous aerial systems and remote sensing, with future hardware and flight validation.", deliverables: ["Autonomous survey concepts", "Vision and sensor integration", "Flight control research", "Environmental monitoring"] },
  { icon: Sun, title: "Renewable energy", description: "Research and development direction for renewable power, energy harvesting and intelligent monitoring.", deliverables: ["Solar energy systems", "Energy harvesting", "Energy telemetry", "Low-power IoT"] },
  { icon: Cpu, title: "Electronics and chip development", description: "Engineering development direction in circuit design, embedded systems and future chip-level research.", deliverables: ["Printed circuit board design", "Embedded electronics", "RF front-end engineering", "Chip architecture research"] },
  { icon: Code2, title: "Application and web development", description: "Software engineering for web platforms, applications and data-integrated systems, from requirements to implementation.", deliverables: ["Web applications", "Intelligent interfaces", "Backend and API integration", "Software evaluation"] },
  { icon: GraduationCap, title: "Workshops and training", description: "Planned practical learning opportunities for students, engineering teams and founders.", deliverables: ["AI and software development", "Digital twin pilot workshops", "Engineering knowledge exchange", "Entrepreneurship and innovation"] },
  { icon: FlaskConical, title: "Robotic engineering", description: "Applied engineering for inspection and intervention in confined or hazardous environments, combining mechanical design, embedded control and AI perception.", deliverables: ["Vision-guided inspection", "Micro-robotic platform research", "Embedded control", "Perception and system integration"] }
];

const disciplines = [
  { id:"intelligent-software", name:"Intelligent software & AI", image:"/cinematic-twin.webp", accent:"#68b8ff", intro:"Design, develop and evaluate intelligent software and connected platforms, from user-facing applications to decision-support agents.", items:[0,9,3,4] },
  { id:"connected-systems", name:"Connected systems & electronics", image:"/cinematic-chip.webp", accent:"#65d5cf", intro:"Explore resilient connectivity and the hardware that makes sensing, communications and computation possible.", items:[1,2,8,5] },
  { id:"physical-engineering", name:"Engineering the physical world", image:"/cinematic-engineering.webp", accent:"#e9b673", intro:"Collaborative research and prototyping directions in robotics, drones and intelligent renewable-energy systems.", items:[11,6,7] },
];

const directionItems = new Set([6,7,8,11,2,5,3]);
const Services = () => {
  const reduced = useReducedMotion();
  return (
    <>
      <Helmet>
        <title>Capabilities · VizionMinds</title>
        <meta name="description" content="Multi-agent AI, RF and radar sensing, Open RAN and 5G resilience and digital twins, applied through computer vision, wearables and robotics." />
        <link rel="canonical" href="https://www.viziontechnology.com/services" />
        <meta property="og:title" content="Capabilities · VizionMinds" />
        <meta property="og:description" content="Multi-agent AI, RF and radar sensing, Open RAN and 5G resilience and digital twins, applied through computer vision, wearables and robotics." />
        <meta property="og:url" content="https://www.viziontechnology.com/services" />
      </Helmet>
    <div className="min-h-screen bg-background services-editorial">
      <Navigation />
      <CinematicJourney showRail={false} continuous>

      {/* Hero */}
      <section className="services-intro relative min-h-[66vh] flex items-center overflow-hidden pt-28 pb-14">
        <div className="absolute inset-0 z-0">
          <img src="/cinematic-factory.webp" alt="" className="w-full h-full object-cover services-intro-art" decoding="async" />
          <div className="absolute inset-0 services-intro-shade" />
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-6 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
              Capabilities
            </Badge>
            <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
              Engineering expertise,
              <br />
              <span className="text-primary">applied with purpose.</span>
            </h1>
            <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
              Explore our software, consulting and applied engineering capabilities, alongside collaborative research directions. We work from the problem to the architecture, prototype and evaluation.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/contact" className="bg-primary text-primary-foreground px-6 py-4 text-sm font-medium hover:bg-primary/90">Discuss your project</Link>
              <a href="#service-disciplines" className="border border-foreground/35 px-6 py-4 text-sm font-medium hover:border-primary">Explore capabilities</a>
            </div>
          </div>
          <p className="services-hero-caption">Concept visualisation</p>
        </div>
      </section>

      <nav id="service-disciplines" aria-label="Service disciplines" className="service-discipline-nav container mx-auto px-6 md:px-12 lg:px-20 scroll-mt-24">
        {disciplines.map(d=><a href={`#${d.id}`} key={d.id}><span style={{background:d.accent}}/>{d.name}</a>)}
        <a href="#training"><span style={{background:"#a9b9ee"}}/>Workshops &amp; training</a>
      </nav>

      {/* Service chapters: editorial visual, readable capabilities, and clear intent. */}
      {disciplines.map((discipline,index)=><CinematicScene id={discipline.id} key={discipline.id}>
        <section className="service-discipline container mx-auto px-6 md:px-12 lg:px-20" style={{"--discipline-accent":discipline.accent} as React.CSSProperties}>
          <div className={`service-discipline-heading ${index%2===1?"service-discipline-reversed":""}`}>
            <motion.figure className="service-discipline-image" initial={reduced?false:{opacity:.55,scale:.985}} whileInView={{opacity:1,scale:1}} viewport={{once:false,amount:.24}} transition={{duration:.34}}>
              <img src={discipline.image} alt="" loading="lazy" decoding="async" width={1360} height={768}/>
              <figcaption>Concept visualisation</figcaption>
            </motion.figure>
            <div>
              <p className="service-discipline-kicker">Engineering discipline</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">{discipline.name}</h2>
              <p className="text-foreground/75 text-base md:text-lg max-w-xl mt-5 leading-relaxed">{discipline.intro}</p>
            </div>
          </div>
          <div className="service-capabilities-grid">
            {discipline.items.map(i=>{const service=services[i];return <motion.article key={service.title} initial={reduced?false:{opacity:.78,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.28}} className="service-capability-card">
              <div className="flex items-start gap-4"><service.icon className="w-7 h-7 shrink-0 service-accent"/><div>
                <p className="service-stage">{directionItems.has(i)?"Research & development direction":i===0?"Core R&D & AI engineering":"Engineering capability"}</p>
                <h3 className="font-display text-xl md:text-2xl font-semibold leading-tight mt-2">{service.title}</h3>
              </div></div>
              <p className="text-foreground/75 leading-relaxed text-base">{service.description}</p>
              <ul className="space-y-2">{service.deliverables.map(d=><li key={d} className="text-sm md:text-base text-foreground/70 flex gap-2"><span className="service-bullet" aria-hidden="true"/> {d}</li>)}</ul>
            </motion.article>})}
          </div>
          <Link to="/contact" className="service-discipline-link">Discuss a project in this area</Link>
        </section>
      </CinematicScene>)}

      <CinematicScene id="training"><section className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="service-training-panel">
          <div>
            <p className="service-discipline-kicker">Workshops &amp; training</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">Learn by building.</h2>
            <p className="text-base md:text-lg text-foreground/75 leading-relaxed mt-5">We are developing practical learning opportunities for students, engineering teams and founders, with hands-on formats to connect theory with application.</p>
            <Link to="/contact?workshop=1" className="inline-flex items-center mt-7 px-6 py-4 bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90">Enquire about training</Link>
          </div>
          <div className="service-training-topics">
            {services[10].deliverables.map(topic=><div key={topic} className="flex items-center gap-3 border-b border-border/50 pb-4"><GraduationCap className="w-5 h-5 text-primary shrink-0"/><span className="text-base text-foreground/85">{topic}</span></div>)}
            <div className="pt-3"><p className="text-sm text-foreground/65 mb-3">See the context behind our engineering and knowledge exchange.</p><Link to="/impact#research-photos" className="text-primary text-sm font-medium hover:text-white">View laboratory and workshop photography</Link></div>
          </div>
        </div>
      </section></CinematicScene>
      {/* CTA */}
      <CinematicScene id="consulting"><div className="marketing-scene-inner"><section className="py-20 md:py-28 border-t border-border/40">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Consulting, engineering & research partnerships
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Bring us your technical challenge. We welcome project enquiries, consulting engagements and research consortia in software, AI, connectivity, sensing, robotics, energy and digital twins. Together we can scope requirements, feasibility and appropriate development milestones.
            </p>
            <Button asChild size="lg" className="rounded-none px-10 py-6 text-[11px] tracking-[0.4em] uppercase">
              <Link to="/contact">
                Start a Conversation <ArrowRight className="ml-3 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section></div></CinematicScene>

      <CinematicScene id="page-connect" footer><Footer /></CinematicScene>
      </CinematicJourney>
    </div>
  </>
  );
};

export default Services;
