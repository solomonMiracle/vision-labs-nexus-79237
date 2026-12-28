import { ArrowUpRight } from "lucide-react";
import "./enterprise-innovation.css";

const asticUrl = "https://chemistry.uniuyo.edu.ng/recent-news/british-council-to-visit-agrosolar-technopreneurship-and-innovation-centre-astic-project";
const photographs = [
  {
    subject: "Renewable energy",
    location: "Solar mini-grid · Bayelsa State",
    date: "27 January 2020",
    description: "Distributed solar infrastructure within a rural landscape.",
    image: "/enterprise-innovation/bayelsa.jpg",
    alt: "Aerial photograph of a solar mini-grid surrounded by trees and a settlement in Bayelsa, Nigeria",
    width: 768, height: 576,
    author: "Rupumped",
    source: "https://commons.wikimedia.org/wiki/File:Mini-Grid_Bayelsa.jpg",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    subject: "Agricultural systems",
    location: "Gidan Akwaja · Kaduna State",
    date: "18 January 2023",
    description: "Farming and irrigation in a river-side agricultural landscape.",
    image: "/enterprise-innovation/irrigation.jpg",
    alt: "Farmers working among green crops beside a river in Gidan Akwaja, Kaduna State, Nigeria",
    width: 960, height: 641,
    author: "Friday musa",
    source: "https://commons.wikimedia.org/wiki/File:Irrigation_Farmers.jpg",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    subject: "Technology and skills",
    location: "Ilorin Innovation Hub · Kwara State",
    date: "26 April 2026",
    description: "An independent centre for technology innovation and training.",
    image: "/enterprise-innovation/ilorin.jpg",
    alt: "Exterior of the Ilorin Innovation Hub with its name displayed on the building and front sign",
    width: 960, height: 540,
    author: "Euniceph",
    source: "https://commons.wikimedia.org/wiki/File:Ilorin_Innovation_Hub,_a_center_for_technology_innovation_training.jpg",
    licence: "CC BY 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
];

export function EnterpriseInnovation() {
  return (
    <div className="enterprise-innovation" aria-labelledby="enterprise-innovation-title">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="enterprise-innovation-heading">
            <div>
              <p className="enterprise-innovation-kicker">Enterprise &amp; sustainable development</p>
              <h2 id="enterprise-innovation-title" className="font-display">Advancing innovation and enterprise in Africa.</h2>
            </div>
            <div className="enterprise-innovation-intro">
              <p>From sustainable energy and agriculture to practical technology skills, local innovation can address real needs and create pathways into enterprise.</p>
            </div>
          </div>
          <div className="enterprise-innovation-programme">
            <article className="enterprise-innovation-programme-copy">
              <p className="enterprise-innovation-kicker">University of Uyo · Existing initiative</p>
              <h3>AgroSolar Technopreneurship and Innovation Centre (ASTIC)</h3>
              <p>ASTIC develops sustainable solar-powered solutions for agricultural and post-harvest challenges. The university's October 2026 announcement details a planned British Council project-monitoring visit.</p>
              <a href={asticUrl} target="_blank" rel="noopener noreferrer">Official ASTIC announcement <ArrowUpRight size={16} aria-hidden="true"/></a>
              <a href="https://unipod.uniuyo.edu.ng/gallery" target="_blank" rel="noopener noreferrer">University Green &amp; Blue UniPod gallery (separate initiative) <ArrowUpRight size={14} aria-hidden="true"/></a>
            </article>
            <article id="enterprise-360" className="enterprise-innovation-programme-copy">
              <p className="enterprise-innovation-kicker">UK–Nigeria · Collaborative programme</p>
              <h3>Enterprise 360</h3>
              <p>VizionMinds is collaborating with Manchester Metropolitan University and the University of Uyo on Enterprise 360, building on existing innovation infrastructure to develop enterprise and practical technology skills. Four bootcamps, a venture challenge and an accelerator are proposed.</p>
              <div className="enterprise-innovation-targets"><div><strong>250</strong><span>Students targeted</span></div><div><strong>30</strong><span>Teams targeted</span></div></div>
              <p className="enterprise-innovation-note">Planned targets, not outcomes achieved.</p>
            </article>
          </div>
          <div className="enterprise-innovation-gallery-heading">
            <h3>Nigeria's wider innovation ecosystem</h3>
            <p>Independent documentary photographs for regional context, not images of ASTIC or Enterprise 360 activities.</p>
          </div>
          <div className="enterprise-innovation-gallery">
            {photographs.map(photo => (
              <figure key={photo.image}>
                <div className="enterprise-innovation-image">
                  <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                </div>
                <figcaption>
                  <h4>{photo.subject}</h4>
                  <p className="enterprise-innovation-location">{photo.location}</p>
                  <p>{photo.description}</p>
                  <p className="enterprise-innovation-credit">
                    {photo.date} · <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author} / Wikimedia Commons</a> ·{" "}
                    <a href={photo.licenceUrl} target="_blank" rel="noopener noreferrer">{photo.licence}</a>. Cropped for display.
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
