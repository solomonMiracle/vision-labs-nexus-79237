import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { EditorialHero, EditorialBand, EditorialHeading, EditorialFigure, EditorialAction } from "@/components/ui/editorial-page";
import "./company-editorial.css";

const disciplines = [
  { title: "Intelligent software", description: "Enterprise applications, agentic AI, analytics and digital transformation.", image: "/hero-concepts/software.webp" },
  { title: "Connected systems", description: "RF and sensing, resilient networks, electronics, 5G and 6G research.", image: "/editorial/research-hero.webp" },
  { title: "Applied engineering", description: "Digital twins, autonomous systems, renewable energy and space intelligence.", image: "/hero-concepts/infrastructure.webp" },
];

const focus = [
  { title: "Research-led engineering", description: "Use clear research questions, reproducible methods and staged validation to guide technical decisions." },
  { title: "Responsible innovation", description: "Design for security, reliability, explainability and appropriate human oversight." },
  { title: "Practical delivery", description: "Move from the problem to requirements, design, prototyping and evaluation with clear milestones." },
];

export default function About() {
  return <>
    <Helmet>
      <title>Company · VizionMinds Technology Group</title>
      <meta name="description" content="Learn about VizionMinds Technology Group: research-led engineering, intelligent software, connected systems and applied technology, with a UK and Nigerian company structure."/>
      <link rel="canonical" href="https://www.viziontechnology.com/about"/>
      <meta property="og:title" content="Company · VizionMinds Technology Group"/>
      <meta property="og:description" content="One group. Connected expertise. Research-led engineering and intelligent technology."/>
      <meta property="og:url" content="https://www.viziontechnology.com/about"/>
            <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Company · VizionMinds Technology Group" />
        <meta name="twitter:description" content="One group. Connected expertise. Research-led engineering and intelligent technology." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
    <div className="vm-editorial-page vm-company-page">
      <Navigation/>
      <main>
        <EditorialHero title="Engineering for a connected world." description="We bring research, intelligent software and applied engineering together to address complex technical challenges." image="/editorial/company-hero.webp" caption="Engineering environment · Concept visualisation" position="center 52%" actions={[{label:"Explore our capabilities",href:"/services"},{label:"Get to know us",href:"#who-we-are"}]}/>
        <nav className="vm-company-index" aria-label="Company page sections"><div className="vm-ed-shell">
          <a href="#who-we-are">Our group</a><a href="#what-we-do">Our expertise</a><a href="#how-we-work">How we work</a><a href="#corporate-information">Corporate information</a>
        </div></nav>
        <EditorialBand id="who-we-are">
          <div id="page-scene-1" className="vm-company-intro">
            <div><span className="vm-ed-redline"/><h2>One group.<br/>Connected expertise.</h2></div>
            <div><p className="vm-company-lead">VizionMinds Technology Group is a research-led engineering and technology organisation, connecting Vizionminds LTD in the United Kingdom and its sister company, Vision Labs LTD in Nigeria.</p>
            <p className="vm-ed-body">Our focus is the intersection of intelligent software, connectivity and physical systems. Through multidisciplinary collaboration we develop technical solutions, undertake research and explore new approaches to complex engineering problems.</p>
            <Link to="/research" className="vm-ed-inline-link">Explore our research</Link></div>
          </div>
        </EditorialBand>
        <EditorialBand id="what-we-do" dark className="vm-company-expertise">
          <div id="page-scene-2"><EditorialHeading title="Expertise across disciplines." description="A common engineering approach connects software development, communications and applied physical systems."/></div>
          <div id="capabilities" className="vm-company-disciplines">
            {disciplines.map(d=><article key={d.title}><div className="vm-company-discipline-image"><img src={d.image} alt="" loading="lazy" decoding="async"/></div><div><h3>{d.title}</h3><p>{d.description}</p><p className="vm-company-caption">Concept visualisation</p></div></article>)}
          </div>
          <div className="vm-company-more" id="engineering"><EditorialAction label="Explore all services" href="/services" secondary/></div>
        </EditorialBand>
        <EditorialBand id="how-we-work">
          <div id="page-scene-3"><EditorialHeading title="From research to practical engineering." description="Clear objectives, careful experimentation and disciplined delivery inform how we approach technical challenges."/></div>
          <div className="vm-company-evidence">
            <EditorialFigure src="/research-photos/printer-assembly.webp" alt="Participants working on fabrication equipment during a laboratory visit" caption="Engineering laboratory visit · Original photograph"/>
            <div className="vm-ed-list" id="page-scene-4">
              {focus.map(f=><div key={f.title}><h3>{f.title}</h3><p>{f.description}</p></div>)}
            </div>
          </div>
        </EditorialBand>
        <EditorialBand dark id="collaboration">
          <EditorialHeading title="Innovation through collaboration." description="Research, technology development and knowledge exchange connect specialist expertise across industry and academia."/>
          <div className="vm-ed-three vm-company-collaboration">
            <div><h3>Research &amp; innovation</h3><p>Discover our research questions, peer-reviewed publications and conference contributions.</p><Link className="vm-ed-inline-link" to="/research#publications">Explore research outputs</Link></div>
            <div><h3>Enterprise &amp; skills</h3><p>Developing practical technology learning, workshops and innovation programmes.</p><Link className="vm-ed-inline-link" to="/impact#community">Enterprise &amp; impact</Link></div>
            <div><h3>Industry engagement</h3><p>Connecting research and engineering communities through collaboration and knowledge exchange.</p><Link className="vm-ed-inline-link" to="/impact#research-communities">Explore collaborations</Link></div>
          </div>
        </EditorialBand>
        <EditorialBand id="corporate-information">
          <div id="page-scene-5"><EditorialHeading title="Our corporate structure." description="A group identity connecting technology development and engineering interests in the United Kingdom and Nigeria."/></div>
          <div className="vm-company-entities">
            <article><div className="vm-company-location">United Kingdom</div><h3>Vizionminds LTD</h3><p>Registered in England and Wales</p><dl><dt>Company number</dt><dd>16939575</dd><dt>Registered office</dt><dd>170 West Road, Westcliff-On-Sea, SS0 9DD, England</dd></dl></article>
            <article><div className="vm-company-location">Nigeria</div><h3>Vision Labs LTD</h3><p>Sister company · Registered in Nigeria</p><dl><dt>Group focus</dt><dd>Technology development, applied engineering and innovation.</dd></dl></article>
          </div>
          <div className="vm-company-policy-row"><Link to="/carbon-reduction-plan">Carbon Reduction Plan</Link><Link to="/cookies">Cookie policy</Link><Link to="/contact">General &amp; business enquiries</Link></div>
        </EditorialBand>
        <EditorialBand dark id="page-connect"><div className="vm-ed-cta"><div><h2>Let’s engineer what comes next.</h2><p>Speak with VizionMinds about software development, engineering solutions, research collaboration and technology projects.</p></div><EditorialAction label="Discuss your project" href="/contact"/></div></EditorialBand>
      </main>
      <Footer compact hideInvitation/>
    </div>
  </>;
}
