import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./cinematic-hero-experience.css";

const chapters = [
  { title: "Introduction", at: 0 },
  { title: "Engineering", at: .37 },
  { title: "Intelligence", at: .70 },
  { title: "Reality", at: 1 },
];

/** Keep the original hero copy, branding and actions intact; only the immersive
 * scene and optional scroll chapters are added. Progress reverses with scroll. */
export function CinematicHeroExperience({ original, children, calm = false }: { original: boolean; children: ReactNode; calm?: boolean }) {
  const hero = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const reduced = !!useReducedMotion();
  const [stage, setStage] = useState(0);
  const [isStill, setIsStill] = useState(false);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end end"] });
  const stillOpacity=useTransform(scrollYProgress,[0,.08,.24],[1,1,0]);
  const explodeOpacity=useTransform(scrollYProgress,[.08,.24,.49,.66],[0,1,1,0]);
  const explodeScale=useTransform(scrollYProgress,[.08,.50],[1.09,1.01]);
  const activeOpacity=useTransform(scrollYProgress,[.49,.66,.85,.97],[0,1,1,0]);
  const flightOpacity=useTransform(scrollYProgress,[.53,.66,.83,.96],[0,1,1,0]);
  const flightScale=useTransform(scrollYProgress,[.53,.95],[1.095,1.005]);
  const flightX=useTransform(scrollYProgress,[.53,.91],[-28,14]);
  const futureOpacity=useTransform(scrollYProgress,[.83,.98,1],[0,1,1]);
  const futureScale=useTransform(scrollYProgress,[.83,1],[1.095,1.015]);
  const futureX=useTransform(scrollYProgress,[.83,1],[24,0]);
  const activeScale=useTransform(scrollYProgress,[.51,1],[1.02,1.05]);
  const stillScale=useTransform(scrollYProgress,[0,.24],[1.01,1.04]);
  // Each copy panel finishes fading before the next begins. Backgrounds alone crossfade.
  const introOpacity = useTransform(scrollYProgress,[0,.10,.16],[1,1,0]);
  const introY = useTransform(scrollYProgress,[0,.16],[0,-12]);
  const engineeringOpacity=useTransform(scrollYProgress,[.19,.25,.43,.49],[0,1,1,0]);
  const intelligenceOpacity=useTransform(scrollYProgress,[.52,.58,.77,.83],[0,1,1,0]);
  const endOpacity=useTransform(scrollYProgress,[.86,.94,1],[0,1,1]);
  const progressWidth=useTransform(scrollYProgress,[0,1],["0%","100%"]);
  useMotionValueEvent(scrollYProgress,"change",v=>{
    progress.current=v;
    setStage(v<.175?0:v<.505?1:v<.845?2:3);
  });
  useEffect(()=>{ if(reduced) progress.current=0; },[reduced]);
  const staticMode = reduced || isStill;
  useEffect(() => {
    document.documentElement.dataset.cinematicMotion = staticMode ? "off" : "on";
    return () => { delete document.documentElement.dataset.cinematicMotion; };
  }, [staticMode]);
  function go(at:number, advance=false) {
    const el=hero.current; if(!el) return;
    const behavior = reduced ? "instant" : "smooth";
    if(staticMode || (advance&&at===1&&stage===3)){ if(at===1) window.scrollTo({top:el.getBoundingClientRect().bottom+window.scrollY,behavior});return;}
    const travel=el.offsetHeight-(el.firstElementChild as HTMLElement).offsetHeight;
    window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+travel*at,behavior});
  }
  if(original) return <section id="intro" className="relative min-h-screen flex items-center overflow-hidden">{children}</section>;
  return (
    <section id="intro" ref={hero} className={`engineering-hero relative ${staticMode ? "engineering-static" : ""} ${calm?"engineering-hero-calm":""}`} aria-label="VizionMinds Technology Group cinematic introduction">
      <div className="engineering-viewport" data-stage={staticMode?0:stage}>
        <div className="engineering-lighting" aria-hidden="true" />
        <div className="engineering-visual" aria-hidden="true">
          <motion.div className="engineering-fallback" style={{opacity:staticMode?1:stillOpacity,scale:staticMode?1:stillScale}} />
          {!staticMode&&<>
            <motion.div className="engineering-keyframe engineering-keyframe-exploded" style={{opacity:explodeOpacity,scale:explodeScale}}/>
            <motion.div className="engineering-keyframe engineering-keyframe-active" style={{opacity:activeOpacity,scale:activeScale}}/>
          </>}
          {!staticMode && !calm && <>
            <motion.div className="engineering-vision-frame engineering-flight-frame" style={{opacity:flightOpacity,scale:flightScale,x:flightX}}>
              <img src="/cinematic-drone.webp" alt="" width={1360} height={768} decoding="async" fetchPriority="low" />
            </motion.div>
            <motion.div className="engineering-vision-frame engineering-future-frame" style={{opacity:futureOpacity,scale:futureScale,x:futureX}}>
              <img src="/cinematic-energy.webp" alt="" width={1360} height={768} decoding="async" fetchPriority="low" />
            </motion.div>
          </>}
        </div>
        <div className="engineering-shade" aria-hidden="true"/>
        <motion.div className="engineering-intro" style={staticMode?undefined:{opacity:introOpacity,y:introY,display:stage===0?"flex":"none",pointerEvents:stage===0?"auto":"none"}} aria-hidden={!staticMode && stage!==0} {...(stage!==0&&!staticMode?{inert:""}:{})}>
          {children}
        </motion.div>

        {!staticMode && <>
          <motion.div className="engineering-chapter" style={{opacity:engineeringOpacity,display:stage===1?"flex":"none",pointerEvents:stage===1?"auto":"none"}} aria-hidden={stage!==1}>
            <div className="engineering-chapter-copy">
              <p className="engineering-kicker"><span/> Advanced engineering</p>
              <h2>Designed<br/>from within.</h2>
              <p>Precision engineering, sensing and connectivity — brought together in one intelligent system.</p>
            </div>
            {!calm && <div className="engineering-detail engineering-detail-right">
              <span className="engineering-detail-line"/>
              <p>Layered electronics</p>
              <p>Signal processing</p>
              <p>Modular architecture</p>
            </div>}
          </motion.div>
          <motion.div className="engineering-chapter" style={{opacity:intelligenceOpacity,display:stage===2?"flex":"none",pointerEvents:stage===2?"auto":"none"}} aria-hidden={stage!==2}>
            <div className={`engineering-chapter-copy${calm?"":" engineering-chapter-right"}`}>
              <p className="engineering-kicker"><span/> Autonomous intelligence</p>
              {!calm && <p className="engineering-inline-concept">Concept visualisation</p>}
              <h2>Intelligence<br/>in motion.</h2>
              <p>Our research connects aerial sensing, robotics, multi-agent AI and resilient networks — exploring intelligence beyond the circuit.</p>
            </div>
            {!calm && <div className="engineering-detail engineering-detail-left">
              <span className="engineering-detail-line"/>
              <p>Sense</p><p>Understand</p><p>Respond</p>
            </div>}
          </motion.div>
          <motion.div className="engineering-chapter engineering-future-chapter" style={{opacity:endOpacity,display:stage===3?"flex":"none",pointerEvents:stage===3?"auto":"none"}} aria-hidden={stage!==3}>
            <div className="engineering-chapter-copy">
              <p className="engineering-kicker"><span/> Research into technology</p>
              {!calm && <p className="engineering-inline-concept">Concept visualisation</p>}
              <h2>From research<br/>to reality.</h2>
              <p>From intelligent sensing to renewable energy and connected infrastructure, our vision is to transform research into technology that works in the real world.</p>
              <Link to="/platforms" tabIndex={stage===3?0:-1} className="engineering-cta">Explore our platforms <ArrowRight size={18}/></Link>
            </div>
          </motion.div>
        </>}

        {(staticMode||stage<(calm?3:2)) && <p className="engineering-concept">Engineering core · Concept visualisation</p>}
        <div className="engineering-controls">
          {staticMode ? <button type="button" className="engineering-scroll" onClick={()=>go(1)}><ChevronDown size={18}/> Continue</button> :
          <button type="button" className="engineering-scroll" onClick={()=>go(chapters[Math.min(stage+1,3)].at,true)}><ChevronDown size={18}/> {stage===3?"Continue to homepage":"Scroll to explore"}</button>}
          {!reduced && <button className="engineering-still" type="button" onClick={()=>{ if(!isStill) window.scrollTo({top:hero.current?.offsetTop||0,behavior:"auto"}); setIsStill(v=>!v); }} aria-pressed={isStill}>{isStill?"Enable motion":"Reduce motion"}</button>}
        </div>
        {!staticMode && <div className="engineering-timeline" aria-label="Hero chapters">
          <div className="engineering-progress"><motion.div style={{width:progressWidth}}/></div>
          {chapters.map((c,i)=><button key={c.title} type="button" onClick={()=>go(c.at)} aria-current={stage===i?"step":undefined} className={stage===i?"active":""}><span/>{c.title}</button>)}
        </div>}
      </div>
    </section>
  );
}
