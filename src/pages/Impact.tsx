import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { ResearchPhotography } from "@/components/ui/research-photography";
import { EnterpriseInnovation } from "@/components/ui/enterprise-innovation";
import { EditorialHero, EditorialBand, EditorialHeading, EditorialFigure, EditorialAction } from "@/components/ui/editorial-page";
import "./impact-redesign.css";

const collaborations=[
  {title:"Network resilience",description:"Multi-agent causal reasoning for fault diagnosis and recovery in Open RAN, private 5G and cloud-native networks."},
  {title:"Physical intelligence",description:"RF and radar imaging, low-power sensors, energy harvesting and digital twins."},
  {title:"Field systems",description:"Computer vision, wearable technology and robotics for inspection and monitoring, as research and development directions."},
];
export default function Impact() {
  return <>
    <Helmet>
      <title>Impact & Partnerships · VizionMinds Technology Group</title>
      <meta name="description" content="Research with real-world purpose: university engagement, Enterprise 360, Manchester Metropolitan University, University of East London, VX International and TISG research collaboration."/>
      <link rel="canonical" href="https://www.viziontechnology.com/impact"/>
            <meta property="og:title" content="Impact & Partnerships · VizionMinds Technology Group" />
        <meta property="og:description" content="Research with real-world purpose: university engagement, Enterprise 360, Manchester Metropolitan University, University of East London, VX International and TISG research collaboration." />
        <meta property="og:url" content="https://www.viziontechnology.com/impact" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Impact & Partnerships · VizionMinds Technology Group" />
        <meta name="twitter:description" content="Research with real-world purpose: university engagement, Enterprise 360, Manchester Metropolitan University, University of East London, VX International and TISG research collaboration." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
    <div className="vm-editorial-page vm-impact-page impact-editorial">
      <Navigation/>
      <main>
        <EditorialHero title="Research with real‑world purpose." description="Engineering knowledge, enterprise development and collaboration across communities." image="/editorial/impact-research-hero.webp" position="center 53%" caption="Research instrumentation · Concept visualisation" actions={[{label:"Explore our impact",href:"#community"},{label:"Explore collaborations",href:"#academic-partnerships"}]}/>
        <section id="africa-innovation" className="vm-ed-band vm-ed-light vm-impact-enterprise"><div id="community"><EnterpriseInnovation/></div></section>
        <EditorialBand id="research-photos">
          <EditorialHeading title="Engineering knowledge into opportunity."/>
          <div className="vm-ed-split">
            <EditorialFigure src="/research-photos/renewable-lab.webp" alt="Renewable energy laboratory containing photovoltaic panels, test instrumentation and workstations" caption="Renewable energy laboratory visit · Original photograph"/>
            <div className="vm-ed-list">
              <div><h3>Laboratory visits</h3><p>Exposure to engineering tools, prototyping facilities and research environments through visits and demonstrations.</p></div>
              <div><h3>Practical training</h3><p>Developing workshops in digital twins, electronics, software and intelligent systems.</p></div>
              <div><h3>Enterprise development</h3><p>Connecting technical knowledge to project development and entrepreneurship, including planned Enterprise 360 activities.</p></div>
              <div><Link to="/services#training" className="vm-ed-inline-link">Explore workshops and training</Link></div>
            </div>
          </div>
          <div className="vm-academic-partnerships" id="academic-partnerships">
            <EditorialHeading title="Academic collaboration." description="Connecting university expertise with practical learning, engineering research and enterprise development."/>
            <article className="vm-university-story" id="university-of-east-london">
              <EditorialFigure src="/research-photos/fabrication-workshop.webp" alt="Participants gathered around digital fabrication equipment during a University of East London Maker Club activity" caption="University of East London · Maker Club and practical engineering activity"/>
              <div className="vm-university-copy">
                <p className="vm-impact-status">Training and knowledge exchange</p>
                <h3>University of East London</h3>
                <p>Engagement through Maker Club activities and practical engineering learning, including digital fabrication, electronics and prototyping. We are exploring further opportunities around renewable energy, fabrication and technology training.</p>
                <a className="vm-ed-inline-link" href="https://www.uel.ac.uk/about-uel/events/2026/october/cdt-maker-club-introduction-world-making" target="_blank" rel="noopener noreferrer">Explore UEL Maker Club</a>
                <a className="vm-ed-inline-link" href="https://www.uel.ac.uk/about/our-schools/school-architecture-computing-engineering/dfuel-home/about-dfuel" target="_blank" rel="noopener noreferrer">Explore UEL Digital Fabrication Lab</a>
              </div>
            </article>
            <details className="vm-impact-photo-gallery"><summary>Browse original laboratory and workshop photographs</summary><ResearchPhotography/></details>
            <article className="vm-university-mmu" id="manchester-metropolitan-university">
              <div className="vm-university-copy">
                <p className="vm-impact-status">Research and enterprise collaboration</p>
                <h3>Manchester Metropolitan University</h3>
                <p>VizionMinds is working with Manchester Metropolitan University (MMU) and the University of Uyo on Enterprise 360, connecting enterprise development, innovation and practical technical skills. Research collaboration also creates opportunities to explore connected systems and applied engineering.</p>
                <Link to="/impact#enterprise-360" className="vm-ed-inline-link">Explore Enterprise 360</Link>
                <figure className="vm-mmu-campus-photo">
                  <img src="/editorial/mmu-chester-street.jpg" alt="Manchester Metropolitan University buildings and university signage on Chester Street, Manchester" width={1000} height={667} loading="lazy" decoding="async"/>
                  <figcaption>Manchester Metropolitan University · Chester Street, 20 May 2026. <a href="https://commons.wikimedia.org/wiki/File:Chester_Street_-_geograph.org.uk_-_8323295.jpg" target="_blank" rel="noopener noreferrer">Chester Street by DS Pugh</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a> · web-sized reproduction.</figcaption>
                </figure>
              </div>
              <div className="vm-mmu-facilities">
                <h4>Engineering facilities at MMU</h4>
                <p>Potential areas for future joint research, prototyping and technical skills development.</p>
                <div className="vm-mmu-facility-list">
                  <div><h5>Mechatronics and robotics</h5><p>Cyber-physical systems, collaborative robotics, smart factory automation and industrial IoT at the Dalton building.</p></div>
                  <div><h5>Engineering laboratories</h5><p>Electrical and electronic engineering, mechanical testing, manufacturing workshops and circuit-board fabrication.</p></div>
                  <div><h5>Digital manufacturing</h5><p>PrintCity offers additive manufacturing, CAD, 3D scanning and prototyping expertise.</p></div>
                </div>
                <div className="vm-university-links"><a className="vm-ed-inline-link" href="https://www.mmu.ac.uk/about-us/faculties/science-engineering/about/new-dalton-building" target="_blank" rel="noopener noreferrer">MMU engineering facilities</a><a className="vm-ed-inline-link" href="https://printcity.mmu.ac.uk/about/" target="_blank" rel="noopener noreferrer">PrintCity</a><a className="vm-ed-inline-link" href="https://www.mmu.ac.uk/business-services/centre-for-enterprise" target="_blank" rel="noopener noreferrer">Centre for Enterprise</a></div>
                <p className="vm-mmu-note">MMU owns and operates these facilities. Specific joint laboratory projects and access would be agreed separately.</p>
              </div>
            </article>
          </div>
        </EditorialBand>
        <EditorialBand id="research-communities" dark>
          <EditorialHeading title="Connecting research communities." description="Convening innovators, researchers and industry to share knowledge and create opportunities for collaboration."/>
          <div className="vm-impact-network">
            <article className="vm-ed-tile" id="vx-international">
              <img src="/editorial/vx-branded-keynote.webp" alt="A keynote speaker on the VX International stage with an audience and VX branded backdrop" loading="lazy" decoding="async" style={{objectPosition:"center 38%"}}/>
              <span className="vm-ed-redline"/><h3>VX International</h3><p>Technology conference and business summit connecting founders, innovators, researchers and industry.</p><span className="vm-ed-tile-caption">Conference keynote · VX branded backdrop edit</span><a className="vm-ed-inline-link" href="https://vxsummit.com" target="_blank" rel="noopener noreferrer">Explore VX International</a>
            </article>
            <article className="vm-ed-tile" id="asset-vizion-alliance">
              <img src="/editorial/asset-conference-networking.webp" alt="Delegates in conversation at the ASSET 2026 conference" loading="lazy" decoding="async" style={{objectPosition:"left center"}}/>
              <span className="vm-ed-redline"/><h3>ASSET VIZION Alliance</h3><p>A separate international research and innovation initiative connecting academic, technical and industry communities.</p><span className="vm-ed-tile-caption">ASSET 2026 · Original conference photograph</span><a className="vm-ed-inline-link" href="https://vizionalliance.org" target="_blank" rel="noopener noreferrer">Explore the Alliance</a>
            </article>
          </div>
        </EditorialBand>
        <EditorialBand id="page-scene-2">
          <EditorialHeading title="Collaborative research & development" description="We welcome research organisations, industry and public bodies exploring connectivity, sensing and autonomous systems."/>
          <div className="vm-ed-three">{collaborations.map(c=><div key={c.title}><h3>{c.title}</h3><p>{c.description}</p></div>)}</div>
          <article className="vm-impact-uel" id="tisg">
            <div><h3>TISG Ltd</h3><p className="vm-impact-status">Industry research &amp; development collaboration</p></div>
            <div><p>VizionMinds founder Miracle Agholor has contributed to collaborative research and development with TISG Ltd as an AI and software specialist. His work has focused on applied AI systems, data and software architecture, and responsible AI governance in engineering contexts.</p><Link to="/research" className="vm-ed-inline-link">Explore our research</Link></div>
          </article>
          <details className="vm-impact-principles" id="page-scene-4"><summary>Our operating principles</summary><div className="vm-ed-list">
            <div><h3>Outcome over output</h3><p>Measure engagements against the client problem they solve.</p></div>
            <div><h3>Augment, do not displace</h3><p>Support engineering judgement with human approval and clear audit trails.</p></div>
            <div><h3>Governance from day one</h3><p>Scope work against applicable regulatory and ethical frameworks.</p></div>
            <div><h3>Long-horizon research</h3><p>Match research timelines to the complexity of the problem.</p></div>
          </div></details>
          <div id="page-scene-3" className="vm-impact-research-link"><Link to="/research" className="vm-ed-inline-link">Explore research questions and publications</Link></div>
        </EditorialBand>
        <EditorialBand dark id="page-scene-5"><div className="vm-ed-cta"><div><h2>Let’s build what comes next, together.</h2><p>Partner with VizionMinds to advance research, innovation and enterprise.</p></div><EditorialAction label="Start a conversation" href="/contact"/></div></EditorialBand>
      </main>
      <Footer compact hideInvitation/>
    </div>
  </>;
}
