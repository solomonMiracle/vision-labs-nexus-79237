import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import "./navigation-motion.css";

const groups = [
  { name: "Platforms", items: [
    ["All platforms", "/platforms"],["VizionMinds Engineering", "/platforms/digital-twin"],
    ["Analytical Intelligence", "/platforms/analytical-intelligence"],["Space Intelligence", "/platforms/space-intelligence"],
  ] },
  { name: "Services", href: "/services" },
  { name: "Research", href: "/research" },
  { name: "Impact", href: "/impact" },
  { name: "Company", items: [["About VizionMinds", "/about"],["Contact", "/contact"]] },
];
export const Navigation = ({ heroTone = null }: { heroTone?: "light" | "dark" | null } = {}) => {
  const {pathname}=useLocation();const [menu,setMenu]=useState(false),[open,setOpen]=useState("");
  const nav=useRef<HTMLElement>(null);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const sync=()=>setScrolled(window.scrollY>48);sync();window.addEventListener("scroll",sync,{passive:true});return()=>window.removeEventListener("scroll",sync);},[]);
  useEffect(()=>{setMenu(false);setOpen("");},[pathname]);
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setMenu(false);setOpen("");}};
    const outside=(e:MouseEvent)=>{if(!nav.current?.contains(e.target as Node))setOpen("");};
    document.addEventListener("keydown",key);document.addEventListener("click",outside);
    return()=>{document.removeEventListener("keydown",key);document.removeEventListener("click",outside);};
  },[]);
  const photoTone = menu ? null : heroTone;
  return <nav ref={nav} className={"vm-motion-nav"+(scrolled||menu?" vm-nav-scrolled":"")+(photoTone?" vm-nav-photo-"+photoTone:"")} aria-label="Main navigation">
    <div className="vm-nav-shell">
      <Link className="vm-nav-brand" to="/" aria-label="VizionMinds Technology Group home"><img src={photoTone==="light"?"/vizionminds-brand-light.webp":"/vizionminds-brand-dark.webp"} alt="VizionMinds Technology Group" width={186} height={57}/></Link>
      <div className="vm-nav-links">
        {groups.map(g=>g.items?<div className="vm-nav-group" key={g.name} onMouseLeave={()=>setOpen(v=>v===g.name?"":v)}>
          <button aria-expanded={open===g.name} className={g.items.some(([,href])=>pathname===href||pathname.startsWith(href+"/"))?"active":""} onClick={()=>setOpen(g.name)} onMouseEnter={()=>setOpen(g.name)}>{g.name}<ChevronDown size={13}/></button>
          {open===g.name&&<div className="vm-nav-dropdown">{g.items.map(([name,href])=><Link key={href} to={href} onClick={()=>setOpen("")}>{name}</Link>)}</div>}
        </div>:<Link key={g.name} className={pathname===g.href?"active":""} to={g.href!}>{g.name}</Link>)}
      </div>
      <Link className="vm-nav-contact" to="/contact">Get started </Link>
      <button type="button" className="vm-nav-mobile-toggle" aria-label={menu?"Close navigation":"Open navigation"} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button>
    </div>
    {menu&&<div className="vm-nav-mobile"><Link to="/" onClick={()=>setMenu(false)}>Home</Link>{groups.map(g=>g.items?<div key={g.name}><p>{g.name}</p>{g.items.map(([name,href])=><Link key={href} to={href} onClick={()=>setMenu(false)}>{name}</Link>)}</div>:<Link key={g.name} to={g.href!} onClick={()=>setMenu(false)}>{g.name}</Link>)}<Link className="vm-nav-mobile-cta" to="/contact" onClick={()=>setMenu(false)}>Get started</Link></div>}
  </nav>;
};
