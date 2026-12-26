import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import type { SystemFrame, SystemKind } from "./system-model-canvas";
import "./system-assembly.css";

const ModelCanvas=lazy(()=>import("./system-model-canvas").then(m=>({default:m.SystemModelCanvas})));
export const systemOrder: SystemKind[]=["drone","chip","agents","energy","satellite"];
export const satelliteOnly: SystemKind[]=["satellite"];
const chapters:Record<SystemKind,{name:string;title:string;description:string;parts:string[];image:string;link:string;action:string}>={
 drone:{name:"Autonomous systems",title:"Engineering takes flight.",description:"Explore the structure of an autonomous aerial system — mechanical design, embedded electronics, sensing and intelligent control.",parts:["Airframe","Flight electronics","Battery","Motor & propeller","Imaging module"],image:"/cinematic-drone.webp",link:"/services",action:"Explore engineering"},
 chip:{name:"Electronics & silicon",title:"Designed from the inside.",description:"From circuit-board architecture to processor integration, RF front-ends and chip-development research.",parts:["Substrate","Circuit board","Processor die","Heat spreader","Thermal assembly"],image:"/engineering-hero-exploded.webp",link:"/services",action:"Explore electronics"},
 agents:{name:"Agentic AI & networks",title:"Intelligence, connected.",description:"Specialised agents reason over signals, coordinate actions and connect applications, networks and physical systems.",parts:["Reasoning core","Sensing","Planning","Evaluation","Connectivity"],image:"/engineering-hero-active.webp",link:"/platforms",action:"Explore platforms"},
 energy:{name:"Renewable energy",title:"Powering what comes next.",description:"Exploring modular solar, wind and energy storage systems through sensing, modelling and intelligent energy management.",parts:["Photovoltaic array","Wind turbine","Rotor assembly","Storage module","Monitoring"],image:"/cinematic-energy.webp",link:"/services",action:"Explore energy research"},
 satellite:{name:"Space & geospatial",title:"Intelligence beyond Earth.",description:"Exploring satellite-derived readings, communications and geospatial analysis for infrastructure and environmental monitoring.",parts:["Satellite bus","Solar wings","Radio antenna","Onboard electronics","Optical payload"],image:"/cinematic-orbital.webp",link:"/platforms/space-intelligence",action:"Explore space intelligence"},
};
const clamp=(n:number)=>Math.min(1,Math.max(0,n));
const ease=(n:number)=>{const v=clamp(n);return v*v*(3-2*v);};
function opening(p:number){return p<.48?ease((p-.08)/.37):1-ease((p-.58)/.30);}
function phase(p:number){if(p<.10)return "Assembled";if(p<.45)return "Separating components";if(p<.60)return "Exploded view";if(p<.89)return "Reassembling";return "Assembled";}
export function SystemAssembly({systems=systemOrder,id="technology"}:{systems?:SystemKind[];id?:string}){
 const stableSystems=useMemo(()=>systems,[systems.join(",")]);
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null);
 const frame=useRef<SystemFrame>({index:0,local:0,open:0,reduced:false});
 const [active,setActive]=useState(0),[status,setStatus]=useState("Assembled"),[visible,setVisible]=useState(false),[ready,setReady]=useState(false),[unavailable,setUnavailable]=useState(false),[reduced,setReduced]=useState(false);
 const onReady=useCallback(()=>setReady(true),[]),onUnavailable=useCallback(()=>{setUnavailable(true);setReady(false);},[]);
 useEffect(()=>{
  const el=root.current,sticky=stage.current;if(!el||!sticky)return;
  const mq=matchMedia("(prefers-reduced-motion: reduce)");let raf=0,prevIndex=-1,prevPhase="",prevReduce=false;
  const observe=new IntersectionObserver(([entry])=>{setVisible(entry.isIntersecting);if(!entry.isIntersecting)setReady(false);},{rootMargin:"180px 0px"});
  observe.observe(el);
  function draw(){
   raf=0;const still=mq.matches||document.documentElement.dataset.cinematicMotion==="off";
   if(still!==prevReduce){prevReduce=still;setReduced(still);frame.current.reduced=still;}
   if(still)return;
   const top=parseFloat(getComputedStyle(sticky!).top)||0,travel=Math.max(1,el!.offsetHeight-sticky!.offsetHeight);
   const p=clamp((top-el!.getBoundingClientRect().top)/travel),n=p*stableSystems.length;
   const index=Math.min(stableSystems.length-1,Math.floor(n)),local=p===1?1:n-index,open=opening(local),label=phase(local);
   frame.current={index,local,open,reduced:false};
   sticky!.style.setProperty("--system-progress",String(p));
   sticky!.style.setProperty("--system-open",String(open));
   if(index!==prevIndex){prevIndex=index;setActive(index);}
   if(label!==prevPhase){prevPhase=label;setStatus(label);}
  }
  const schedule=()=>{if(!raf)raf=requestAnimationFrame(draw);};
  const observer=new MutationObserver(schedule);observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-cinematic-motion"]});
  addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});mq.addEventListener("change",schedule);schedule();
  return()=>{cancelAnimationFrame(raf);observe.disconnect();observer.disconnect();removeEventListener("scroll",schedule);removeEventListener("resize",schedule);mq.removeEventListener("change",schedule);};
 },[stableSystems]);
 function jump(index:number,local=.04){
  const el=root.current,sticky=stage.current;if(!el||!sticky)return;
  if(reduced){frame.current={index,local,open:opening(local),reduced:true};setActive(index);setStatus(phase(local));return;}
  const top=parseFloat(getComputedStyle(sticky).top)||0,travel=Math.max(1,el.offsetHeight-sticky.offsetHeight);
  window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top-top+travel*((index+local)/stableSystems.length),behavior:"instant"});
 }
 const scene=chapters[stableSystems[active]||stableSystems[0]];
 return <section ref={root} id={id} className={`system-assembly${reduced?" system-assembly-reduced":""}`} style={{"--system-count":stableSystems.length} as React.CSSProperties} aria-label="Interactive engineering assembly">
 <div ref={stage} className="system-assembly-stage">
  <div className="system-assembly-ambient" aria-hidden="true"/>
  <div className="system-model-zone">
    <img key={scene.image} src={scene.image} alt="" className={`system-model-poster${ready?" is-hidden":""}`} width={1360} height={768} decoding="async" loading="lazy"/>
    {visible&&!unavailable&&<Suspense fallback={null}><ModelCanvas kinds={stableSystems} frame={frame} onReady={onReady} onUnavailable={onUnavailable}/></Suspense>}
    <div className="system-model-vignette" aria-hidden="true"/>
    <div className="system-status"><span className="system-status-light"/><span>{ready?status:unavailable?"Concept visual":"Loading assembly"}</span></div>
    <div className="system-orbit-mark" aria-hidden="true"><span/> <span/> <span/></div>
  </div>
  <div className="system-stage-inner container mx-auto px-6 md:px-12 lg:px-20">
   <div className="system-chapter-copy" key={scene.name}>
    <p className="system-kicker"><span/>{scene.name}</p>
    <h2 className="font-display">{scene.title}</h2>
    <p className="system-description">{scene.description}</p>
    <div className="system-components" aria-label="Conceptual component groups">{scene.parts.map(part=><span key={part}>{part}</span>)}</div>
    <Link to={scene.link} className="system-link">{scene.action} <ArrowUpRight size={17}/></Link>
   </div>
  </div>
  <div className="system-stage-controls">
   <div className="system-stage-actions">
    <button type="button" onClick={()=>jump(active,.51)} aria-label="Separate the components"><ChevronsUpDown size={18}/><span>Explode</span></button>
    <button type="button" onClick={()=>jump(active,.94)} aria-label="Reassemble the components"><ChevronsDownUp size={18}/><span>Assemble</span></button>
    <span className="system-caption">Conceptual engineering visualisation</span>
   </div>
   <div className="system-tab-row" aria-label="Choose an engineering concept">
    {stableSystems.map((kind,i)=><button type="button" key={kind} aria-current={i===active?"step":undefined} onClick={()=>jump(i)}><span className="system-tab-bar"/><span>{chapters[kind].name}</span></button>)}
   </div>
   <div className="system-track"><span/></div>
   <span className="system-scroll-note"><ArrowDown size={13}/> Scroll to separate, rotate and reassemble</span>
  </div>
 </div>
 </section>;
}
