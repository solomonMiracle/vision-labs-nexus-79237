import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./technology-assembly.css";

const scenes = [
  { title:"From circuit to system.", label:"Electronics & silicon", image:"/engineering-hero-exploded.webp", text:"PCB design, embedded systems, RF front-ends and chip-development research.", status:"Engineering development direction" },
  { title:"Software that connects.", label:"Application & web development", image:"/cinematic-software.webp", text:"Web applications, intelligent platforms and software engineering that connect data, people and physical systems.", status:"Software engineering" },
  { title:"Intelligence at the edge.", label:"Agentic AI & RF", image:"/engineering-hero-active.webp", text:"Multi-agent reasoning, radio-frequency sensing and next-generation connectivity, with evaluation and human oversight.", status:"Core R&D" },
  { title:"Precision in motion.", label:"Robotics & engineering", image:"/cinematic-factory.webp", text:"Robotic perception, embedded control and system integration for future inspection and production environments.", status:"Applied engineering research" },
];

const clamp = (n:number) => Math.min(1,Math.max(0,n));
export function TechnologyAssembly({id="technology"}:{id?:string}) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [active,setActive] = useState(0);
  const [still,setStill] = useState(false);
  useEffect(() => {
    const el=root.current, stage=viewport.current;
    if (!el || !stage) return;
    const slides=Array.from(stage.querySelectorAll<HTMLElement>(".assembly-slide"));
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0, index=-1;
    const draw=()=>{
      frame=0;
      const reduce=media.matches || document.documentElement.dataset.cinematicMotion==="off";
      setStill(reduce);
      if(reduce) return;
      const p=clamp(-el.getBoundingClientRect().top / Math.max(1,el.offsetHeight-stage.offsetHeight))*(slides.length-1);
      const next=Math.round(p);
      if(next!==index){index=next;setActive(next);}
      slides.forEach((slide,i)=>{
        const distance=i-p;
        const opacity=clamp(1-Math.abs(distance));
        slide.style.setProperty("--frame-opacity",String(opacity));
        slide.style.setProperty("--frame-scale",String(1.025+Math.abs(distance)*.10));
        slide.style.setProperty("--frame-shift",`${distance*42}px`);
      });
      stage.style.setProperty("--assembly-progress",String(p/(slides.length-1)));
    };
    const schedule=()=>{if(!frame) frame=requestAnimationFrame(draw);};
    const obs=new MutationObserver(schedule);obs.observe(document.documentElement,{attributes:true,attributeFilter:["data-cinematic-motion"]});
    addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});media.addEventListener("change",schedule);schedule();
    return()=>{if(frame)cancelAnimationFrame(frame);obs.disconnect();removeEventListener("scroll",schedule);removeEventListener("resize",schedule);media.removeEventListener("change",schedule);};
  },[]);
  function jump(i:number) {
    const el=root.current,stage=viewport.current;if(!el||!stage)return;
    window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+(el.offsetHeight-stage.offsetHeight)*i/(scenes.length-1),behavior:"instant"});
  }
  return <section ref={root} id={id} className={`technology-assembly${still?" assembly-static":""}`} aria-label="Engineering technology portfolio">
    <div ref={viewport} className="assembly-viewport">
      {scenes.map((scene,i)=><article className="assembly-slide" key={scene.label} aria-hidden={!still && active!==i} style={{"--frame-opacity":i===0?1:0} as React.CSSProperties}>
        <img src={scene.image} alt="" width="1360" height="768" loading={i<2?"eager":"lazy"} decoding="async" className="assembly-image"/>
        <div aria-hidden="true" className="assembly-shade"/>
        <div className="assembly-content container mx-auto px-6 md:px-12 lg:px-20">
          <p className="font-mono text-[11px] uppercase tracking-[.22em] text-primary mb-5">{scene.label}</p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] max-w-2xl">{scene.title}</h2>
          <p className="mt-6 text-base md:text-lg text-foreground/80 leading-relaxed max-w-md">{scene.text}</p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[#a8bfdc]">{scene.status}</p>
          <Link tabIndex={still||active===i?0:-1} to="/services" className="inline-flex items-center gap-3 mt-7 text-xs uppercase tracking-widest text-primary hover:text-foreground">Explore capabilities <ArrowRight size={16}/></Link>
        </div>
      </article>)}
      {!still && <div className="assembly-controls">
        <div className="assembly-controls-row">
          <button onClick={()=>jump(Math.max(0,active-1))} disabled={active===0} aria-label="Previous technology"><ChevronLeft size={19}/></button>
          <div className="assembly-tabs" aria-label="Technology chapters">{scenes.map((scene,i)=><button key={scene.label} onClick={()=>jump(i)} aria-current={active===i?"step":undefined} aria-label={scene.label} title={scene.label}><span/><span className="assembly-tab-label">{scene.label}</span></button>)}</div>
          <button onClick={()=>jump(Math.min(scenes.length-1,active+1))} disabled={active===scenes.length-1} aria-label="Next technology"><ChevronRight size={19}/></button>
        </div><div className="assembly-progress"><div/></div>
        <p className="assembly-caption">Concept visualisations · development directions</p>
      </div>}
    </div>
  </section>;
}
