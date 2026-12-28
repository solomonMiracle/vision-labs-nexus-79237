import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { EditorialHero, EditorialBand, EditorialHeading, EditorialFigure, EditorialAction } from "@/components/ui/editorial-page";
import { PhysicalTechnologyFilm, type FilmKind } from "@/components/ui/physical-technology-film";
import { Brain, GraduationCap, FlaskConical, Plane, Sun, Cpu, Code2, Search, Settings, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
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


const researchDirections = new Set([2,3,5,6,7,8,11]);
const technicalGroups = [
  {title:"Intelligent software & AI",items:[0,9,3,4]},
  {title:"Connected systems & electronics",items:[1,2,8,5]},
  {title:"Physical engineering",items:[11,6,7]},
];
const films: FilmKind[] = ["drone", "energy", "satellite"];
export default function Services() {
  const [showFilm,setShowFilm]=useState(false);
  return <>
    <Helmet>
      <title>Engineering & Software Services · VizionMinds</title>
      <meta name="description" content="Enterprise software, web and mobile applications, intelligent automation, applied engineering, consulting and research development."/>
      <link rel="canonical" href="https://www.viziontechnology.com/services"/>
            <meta property="og:title" content="Engineering & Software Services · VizionMinds" />
        <meta property="og:description" content="Enterprise software, web and mobile applications, intelligent automation, applied engineering, consulting and research development." />
        <meta property="og:url" content="https://www.viziontechnology.com/services" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Engineering & Software Services · VizionMinds" />
        <meta name="twitter:description" content="Enterprise software, web and mobile applications, intelligent automation, applied engineering, consulting and research development." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
    <div className="vm-editorial-page vm-services-page">
      <Navigation/>
      <main>
        <EditorialHero title="Engineering technology. Delivering solutions." description="Software, intelligent systems and applied engineering for real-world challenges." image="/editorial/services-hero.webp" caption="Engineering concept visualisation" actions={[{label:"Discuss your project",href:"/contact"},{label:"Explore capabilities",href:"#service-disciplines"}]}/>
        <div className="vm-service-tabs" id="service-disciplines"><nav className="vm-ed-shell" aria-label="Service disciplines">
          <a href="#intelligent-software">Software &amp; digital transformation</a><a href="#connected-systems">Connected systems</a><a href="#physical-engineering">Applied engineering</a><a href="#training">Training &amp; consultancy</a>
        </nav></div>
        <EditorialBand id="intelligent-software">
          <EditorialHeading title="Software & digital transformation"/>
          <div className="vm-ed-split">
            <EditorialFigure src="/hero-concepts/software.webp" alt="Conceptual enterprise dashboard on monitor, laptop and tablet" caption="Enterprise software and web application concept"/>
            <div className="vm-ed-list">
              <div><h3>Enterprise software</h3><p>Tailored business systems, operational dashboards, workflow platforms, secure data integration and APIs.</p></div>
              <div><h3>Web & mobile applications</h3><p>Responsive websites, customer portals, progressive web applications and mobile application development.</p></div>
              <div><h3>Intelligent automation</h3><p>AI-enabled workflows, retrieval-augmented systems and multi-agent orchestration, with human oversight and evaluation.</p></div>
              <div><EditorialAction label="Discuss your software project" href="/contact"/></div>
            </div>
          </div>
        </EditorialBand>
        <div className="vm-ed-showcase" id="physical-engineering">
          <article className="vm-ed-tile"><img src="/cinematic-factory.webp" alt="" loading="lazy" decoding="async"/><span className="vm-ed-redline"/><h3>Engineering & connected systems</h3><p>Integrated hardware, sensing, electronics, communications and intelligent control. Robotics and autonomous systems are active development directions.</p><span className="vm-ed-tile-caption">Concept visualisation</span><a href="#connected-systems" className="vm-ed-inline-link">Explore engineering capabilities</a></article>
          <article className="vm-ed-tile" id="training"><img src="/cinematic-energy.webp" alt="" loading="lazy" decoding="async"/><span className="vm-ed-redline"/><h3>Research, training & consultancy</h3><p>Technical feasibility, evaluation, knowledge exchange and proposed hands-on workshops for engineers, students and founders.</p><span className="vm-ed-tile-caption">Concept visualisation</span><Link className="vm-ed-inline-link" to="/contact?workshop=1">Enquire about training</Link></article>
        </div>
        <EditorialBand id="connected-systems">
          <EditorialHeading title="Engineering capabilities" description="Explore our areas of technical practice and research. Development directions are distinguished from deployable commercial services."/>
          <div className="vm-service-directory">
            {technicalGroups.map(group=><div key={group.title}><h3>{group.title}</h3>{group.items.map(i=>{const s=services[i];return <details key={s.title} className="vm-service-detail"><summary><span>{s.title}</span><small>{researchDirections.has(i)?"R&D direction":"Capability"}</small><span className="vm-service-plus" aria-hidden="true">+</span></summary><div><p>{s.description}</p><ul>{s.deliverables.map(d=><li key={d}>{d}</li>)}</ul></div></details>})}</div>)}
          </div>
          <div className="vm-service-training-line"><div><h3>Workshops &amp; professional development</h3><p>{services[10].deliverables.join(" · ")}</p></div><Link className="vm-ed-inline-link" to="/impact#research-photos">See laboratory and workshop photography</Link></div>
        </EditorialBand>
        <section id="technology" className="vm-ed-dark vm-service-film">
          <div className="vm-ed-shell vm-service-film-intro"><div><span className="vm-ed-redline"/><h2>Engineering in motion.</h2><p>Explore how systems come together, from component inspection to operation.</p></div><button type="button" className="vm-ed-button vm-ed-button-secondary" aria-expanded={showFilm} aria-controls="service-motion-study" onClick={()=>setShowFilm(p=>!p)}>{showFilm?"Close motion studies":"Explore the motion studies"}</button></div>
          {showFilm&&<div id="service-motion-study"><PhysicalTechnologyFilm id="technology-film" kinds={films} compact/></div>}
        </section>
        <EditorialBand>
          <EditorialHeading title="From discovery to delivery"/>
          <div className="vm-ed-three vm-service-process">
            {[[Search,"Discover","Define the problem, requirements, constraints and success criteria."],[Settings,"Engineer","Design and build the appropriate software or engineering solution."],[CheckCircle,"Validate","Test, evaluate and refine the solution against agreed criteria."]].map(([Icon,title,body])=>{const Symbol=Icon as typeof Search;return <div key={String(title)}><Symbol size={27} strokeWidth={1.5}/><h3>{String(title)}</h3><p>{String(body)}</p></div>})}
          </div>
        </EditorialBand>
        <EditorialBand dark id="consulting"><div className="vm-ed-cta"><div><h2>Let’s build what comes next.</h2><p>Bring us your technical challenge. We welcome consulting, software development, engineering and research collaboration enquiries.</p></div><EditorialAction href="/contact" label="Discuss your project"/></div></EditorialBand>
      </main>
      <Footer compact hideInvitation/>
    </div>
  </>;
}
