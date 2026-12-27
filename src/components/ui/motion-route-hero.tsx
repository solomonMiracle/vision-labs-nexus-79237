import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion,useReducedMotion,useScroll,useTransform } from "framer-motion";
import { ArrowDown,ArrowUpRight } from "lucide-react";
import "./motion-route-hero.css";
type Action={label:string;href:string};
export function MotionRouteHero({eyebrow,title,accent,description,image,label,position="70% center",actions=[],back=false}:{eyebrow:string;title:string;accent:string;description:string;image?:string;label?:string;position?:string;actions?:Action[];back?:boolean}){
 const ref=useRef<HTMLElement>(null);
 const {scrollYProgress:p}=useScroll({target:ref,offset:["start start","end start"]});
 const reduced=useReducedMotion();
 const scale=useTransform(p,[0,1],[1.015,1.14]),y=useTransform(p,[0,1],[0,65]),copy=useTransform(p,[0,.85],[0,-22]);
 return <section ref={ref} className="vm-route-hero" id="intro">
  <div className="vm-route-art" aria-hidden="true">{image&&<motion.img src={image} alt="" style={{objectPosition:position,scale:reduced?1:scale,y:reduced?0:y}} decoding="async" fetchPriority="high"/>}</div><div className="vm-route-veil"/>
  <motion.div className="vm-route-copy" style={{y:reduced?0:copy}} initial={reduced?false:{opacity:0,translateY:12}} animate={{opacity:1,translateY:0}} transition={{duration:.35}}>
   {back&&<Link className="vm-route-back" to="/platforms">← All platforms</Link>}
   <p className="vm-route-eyebrow"><i/>{eyebrow}</p><h1>{title}<span>{accent}</span></h1>
   <p className="vm-route-lead">{description}</p>
   {actions.length>0&&<div className="vm-route-actions">{actions.map((a,i)=>a.href.startsWith("#")?<a className={i===0?"vm-route-primary":"vm-route-secondary"} key={a.href} href={a.href}>{a.label}<ArrowDown size={16}/></a>:<Link className={i===0?"vm-route-primary":"vm-route-secondary"} key={a.href} to={a.href}>{a.label}<ArrowUpRight size={16}/></Link>)}</div>}
  </motion.div>
  {label&&<span className="vm-route-caption">{label}</span>}
  <button type="button" className="vm-route-scroll" onClick={()=>{const el=ref.current;if(el)window.scrollTo({top:el.getBoundingClientRect().bottom+window.scrollY-72,behavior:"instant"});}}>Explore below <ArrowDown size={16}/></button>
 </section>;
}
