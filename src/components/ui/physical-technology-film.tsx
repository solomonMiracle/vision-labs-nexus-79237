import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./physical-technology-film.css";
export type FilmKind="drone"|"electronics"|"intelligence"|"energy"|"satellite";
type Film={name:string;title:string;explodedTitle:string;description:string;detail:string;shots:[string,string,string,string];link:string;action:string;positions:[string,string,string,string]};
const films:Record<FilmKind,Film>={
 drone:{name:"Drone technology",title:"Engineered to fly.",explodedTitle:"Precision in every part.",description:"Autonomous aerial systems, intelligent sensing and embedded control.",detail:"Explore the airframe, flight electronics, battery, propulsion and imaging system.",shots:["/cinematic-drone-assembled.webp","/cinematic-drone-inspection.webp","/cinematic-drone-assembled.webp","/cinematic-drone.webp"],link:"/services",action:"Explore engineering",positions:["72% 50%","72% 50%","72% 50%","68% 50%"]},
 electronics:{name:"Electronics & RF",title:"Intelligence starts here.",explodedTitle:"Designed from within.",description:"Chip-development research, embedded electronics, RF front-ends and precision sensing.",detail:"From circuit-board architecture to interconnected electronic and signal-processing components.",shots:["/engineering-hero-fallback.webp","/engineering-hero-exploded.webp","/engineering-hero-fallback.webp","/cinematic-chip.webp"],link:"/services",action:"Explore electronics",positions:["80% 50%","80% 50%","80% 50%","25% 50%"]},
 intelligence:{name:"Software & agentic AI",title:"Engineering intelligence.",explodedTitle:"Connected by design.",description:"Web applications, intelligent software agents and resilient communication systems.",detail:"Connecting research, infrastructure and human decision-making through software and data.",shots:["/cinematic-software.webp","/cinematic-engineering.webp","/cinematic-software.webp","/cinematic-command.webp"],link:"/platforms",action:"Explore our platforms",positions:["68% 50%","70% 50%","68% 50%","65% 50%"]},
 energy:{name:"Renewable energy",title:"Powering what comes next.",explodedTitle:"Energy from within.",description:"Exploring renewable generation, sensing, storage and intelligent energy management.",detail:"From the physical photovoltaic module and power electronics to the wider renewable energy system.",shots:["/cinematic-energy-assembled.webp","/cinematic-energy-inspection.webp","/cinematic-energy-assembled.webp","/cinematic-energy.webp"],link:"/services",action:"Explore energy research",positions:["76% 50%","76% 50%","76% 50%","65% 50%"]},
 satellite:{name:"Space & geospatial",title:"Beyond the horizon.",explodedTitle:"Built for observation.",description:"Exploring satellite-derived readings, communications and spatial intelligence for real-world environments.",detail:"Satellite structure, solar power, radio communications and optical instruments, connected to Earth.",shots:["/cinematic-satellite-assembled.webp","/cinematic-satellite-inspection.webp","/cinematic-satellite-assembled.webp","/cinematic-orbital.webp"],link:"/platforms/space-intelligence",action:"Explore space intelligence",positions:["76% 50%","76% 50%","76% 50%","64% 50%"]},
};
export const technologyFilms:FilmKind[]=["drone","electronics","intelligence","energy","satellite"];
export const spaceFilms:FilmKind[]=["satellite"];
export const serviceFilms:FilmKind[]=["drone","energy"];
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const smooth=(a:number,b:number,x:number)=>{const n=clamp((x-a)/(b-a));return n*n*(3-2*n);};
type State={active:number;phase:"introduction"|"inspection"|"operation";reduced:boolean};
export function PhysicalTechnologyFilm({id="technology",kinds=technologyFilms,compact=false}:{id?:string;kinds?:FilmKind[];compact?:boolean}){
 const section=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null);
 const stillSelection=useRef(0);
 const [view,setView]=useState<State>({active:0,phase:"introduction",reduced:false});
 useEffect(()=>{
  const root=section.current,screen=stage.current;if(!root||!screen)return;
  const shots=Array.from(screen.querySelectorAll<HTMLElement>(".physical-film-scene"));
  const copy=Array.from(screen.querySelectorAll<HTMLElement>(".physical-film-copy-scene"));
  // Decode the compact sequence early so rapid chapter changes do not flash an empty frame.
  if(compact)screen.querySelectorAll<HTMLImageElement>(".physical-film-shot img").forEach(img=>{void img.decode().catch(()=>{});});
  const mq=matchMedia("(prefers-reduced-motion: reduce)");
  let raf=0,prev="",visible=true;
  const draw=()=>{
   raf=0;const still=mq.matches||document.documentElement.dataset.cinematicMotion==="off";
   const rect=root.getBoundingClientRect();
   if(!visible&&!still)return;
   const top=parseFloat(getComputedStyle(screen).top)||0,travel=Math.max(1,root.offsetHeight-screen.offsetHeight);
   const p=still?0:clamp((top-rect.top)/travel),n=p*kinds.length;
   let a=still?stillSelection.current:Math.min(kinds.length-1,Math.floor(n)),local=still?0:p===1?1:n-a;
   // The final part of a chapter dissolves into the next photographed system.
   const cross=a<kinds.length-1?smooth(compact?.82:.88,1,local):0;
   const display=cross>.5?a+1:a;
   const l=display===a?local:0;
   const phase=l<.16?"introduction":l<.56?"inspection":"operation";
   const key=`${display}:${compact?"chapter":phase}:${still}`;
   if(key!==prev){prev=key;setView({active:display,phase,reduced:still});}
   screen.style.setProperty("--film-progress",String(p));
   if(compact)copy.forEach((el,i)=>{
      // Fade the outgoing copy fully before revealing the incoming title.
      const alpha=i===a?1-smooth(0,.48,cross):i===a+1?smooth(.52,1,cross):0;
      el.style.setProperty("--copy-opacity",String(alpha));
      el.style.setProperty("--copy-y",`${(1-alpha)*8}px`);
   });
   shots.forEach((s,i)=>{
    const amount=i===a?1:i===a+1?cross:0;
    s.style.setProperty("--chapter-opacity",String(amount));
    if(compact){s.toggleAttribute("data-film-warm",i===a||i===a+1);}
    if(amount===0)return;
    const t=i===a?local:0;
    const separate=smooth(.08,.27,t);
    const join=smooth(compact?.36:.44,compact?.53:.62,t);
    const context=smooth(compact?.59:.68,compact?.78:.87,t);
    const weights=[1,separate,join,context];
    const frames=s.querySelectorAll<HTMLElement>(".physical-film-shot");
    frames.forEach((frame,j)=>{
      const scale=j===0?1.07+t*.055:j===1?1.04+Math.max(0,t-.24)*.17:j===2?1.08-(t-.5)*.045:1.12-(t-.7)*.18;
      const shift=j===0?-10+t*20:j===1?(t-.34)*40:j===2?(t-.50)*30:(t-.7)*-32;
      frame.style.setProperty("--shot-opacity",String(weights[j]));
      frame.style.setProperty("--shot-scale",String(Math.max(1.015,scale)));
      frame.style.setProperty("--shot-x",`${shift}px`);
    });
   });
  };
  const schedule=()=>{if(!raf)raf=requestAnimationFrame(draw);};
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();},{rootMargin:"160px"});io.observe(root);
  const observer=new MutationObserver(schedule);observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-cinematic-motion"]});
  addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});mq.addEventListener("change",schedule);schedule();
  return()=>{if(raf)cancelAnimationFrame(raf);io.disconnect();observer.disconnect();removeEventListener("scroll",schedule);removeEventListener("resize",schedule);mq.removeEventListener("change",schedule);};
 },[kinds,compact]);
 function jump(index:number){
  const root=section.current,screen=stage.current;if(!root||!screen)return;
  if(view.reduced){stillSelection.current=index;setView({active:index,phase:"introduction",reduced:true});return;}
  const top=parseFloat(getComputedStyle(screen).top)||0;
  window.scrollTo({top:window.scrollY+root.getBoundingClientRect().top-top+(root.offsetHeight-screen.offsetHeight)*(index+.02)/kinds.length,behavior:"instant"});
 }
 const scene=films[kinds[view.active]];
 const isInspection=view.phase==="inspection";
 return <section ref={section} id={id} className={`physical-film${compact?" physical-film-compact":""}${view.reduced?" physical-film-static":""}`} style={{"--film-count":kinds.length} as React.CSSProperties} aria-label="Engineering and technology cinematic journey">
   <div ref={stage} className="physical-film-stage">
    <div className="physical-film-visual" aria-hidden="true">
     {kinds.map((kind,index)=><div className="physical-film-scene" key={kind} data-active={index===view.active} style={{"--chapter-opacity":index===0?1:0} as React.CSSProperties}>
        {films[kind].shots.map((src,j)=><div className="physical-film-shot" key={`${kind}-${j}`} style={{"--shot-opacity":j===0?1:0, "--shot-position":films[kind].positions[j]} as React.CSSProperties}>
          <picture>{/-(inspection|assembled)\.webp$/.test(src) && <source media="(max-width:767px)" srcSet={src.replace(".webp","-mobile.webp")}/>}<img src={src} alt="" decoding="async" loading={compact||index<2?"eager":"lazy"} fetchPriority={compact&&index>0?"low":"auto"} width={1600} height={900}/></picture>
        </div>)}
      </div>)}
    </div>
    <div className="physical-film-shade" aria-hidden="true"/>
    <div className="physical-film-copy container mx-auto px-6 md:px-12 lg:px-20">
      {compact ? kinds.map((kind,i)=>{
        const item=films[kind],active=i===view.active;
        return <div key={kind} className="physical-film-story physical-film-copy-scene" data-active={active} aria-hidden={!active} style={{"--copy-opacity":i===0?1:0} as React.CSSProperties}>
          <p className="physical-film-kicker">{item.name}</p>
          <h2 className="font-display">{item.title}</h2>
          <p className="physical-film-description">{item.description}</p>
          <Link to={item.link} tabIndex={active?0:-1} className="physical-film-link">{item.action}</Link>
        </div>;
      }) : <div key={`${view.active}-${isInspection}`} className="physical-film-story">
        <p className="physical-film-kicker"><span/>{scene.name}</p>
        <h2 className="font-display">{isInspection?scene.explodedTitle:scene.title}</h2>
        <p className="physical-film-description">{isInspection?scene.detail:scene.description}</p>
        <Link to={scene.link} className="physical-film-link">{scene.action}</Link>
      </div>}
    </div>
    <div className="physical-film-bottom">
      <div className="physical-film-label">{!compact && <span>{isInspection?"Component inspection":view.phase==="operation"?"System in context":scene.name}</span>}<span>Concept visualisation</span></div>
      <div className="physical-film-track"><span/></div>
      <div className="physical-film-chapters" aria-label="Technology chapters">
       {kinds.map((kind,i)=><button type="button" key={kind} onClick={()=>jump(i)} aria-current={view.active===i?"step":undefined}>{films[kind].name}</button>)}
      </div>
    </div>
   </div>
  </section>;
}
