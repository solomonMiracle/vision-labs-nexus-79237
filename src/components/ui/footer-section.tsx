import { Link } from "react-router-dom";
import { openCookieSettings } from "@/lib/cookie-consent";
import "./professional-footer.css";

const footerSections = [
  {label:"Technology",links:[
    ["All platforms","/platforms"],["VizionMinds Engineering","/platforms/digital-twin"],
    ["Analytical Intelligence","/platforms/analytical-intelligence"],["Space Intelligence","/platforms/space-intelligence"],["Engineering capabilities","/services"]
  ]},
  {label:"Group",links:[
    ["About VizionMinds","/about"],["Research & innovation","/research"],
    ["Projects & evidence","/#projects-evidence"],["Impact & partnerships","/impact"],["Contact","/contact"]
  ]},
  {label:"Policies",links:[["Cookie policy","/cookies"],["Carbon Reduction Plan","/carbon-reduction-plan"]]},
];

export function Footer({ compact = false, hideInvitation = false }: { compact?: boolean; hideInvitation?: boolean } = {}) {
  const year = new Date().getFullYear();
  return <footer className={"vm-professional-footer"+(compact?" vm-footer-compact":"")}>
    <div className="vm-footer-container">
      {!hideInvitation && <div className="vm-footer-invitation">
        <div><h2>Let’s build what comes next.</h2><p>Research partnerships, engineering projects and technology pilots.</p></div>
        <Link to="/contact" className="vm-footer-cta">Start a conversation</Link>
      </div>}
      <div className="vm-footer-directory">
        <div className="vm-footer-about">
          <Link to="/" aria-label="VizionMinds Technology Group home"><img src="/vizionminds-brand-dark.webp" width={260} height={81} alt="VizionMinds Technology Group"/></Link>
          <p>Research-led engineering across autonomous intelligence, sensing, connectivity and digital systems.</p>
        </div>
        {footerSections.map(s=><div className="vm-footer-links" key={s.label}><h3>{s.label}</h3><ul>{s.links.map(([title,href])=><li key={href}><Link to={href}>{title}</Link></li>)}{s.label==="Policies"&&<li><button type="button" onClick={openCookieSettings}>Cookie settings</button></li>}</ul></div>)}
      </div>
      <div className="vm-footer-legal">
        <div><h3>United Kingdom</h3><p>Vizionminds LTD · Registered in England and Wales</p><p>Co. No. 16939575 · 170 West Road, Westcliff-On-Sea, SS0 9DD</p></div>
        <div><h3>Nigeria</h3><p>Vision Labs LTD · Registered in Nigeria</p></div>
        <p className="vm-footer-copyright">© {year} VizionMinds Technology Group. All rights reserved.</p>
      </div>
    </div>
  </footer>
}
