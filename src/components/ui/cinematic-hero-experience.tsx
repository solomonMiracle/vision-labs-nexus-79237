import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ChevronDown, ArrowRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import "./cinematic-hero-experience.css";

const chapters = [
  { title: "Introduction", at: 0 },
  { title: "Engineering", at: .33 },
  { title: "Intelligence", at: .69 },
  { title: "Reality", at: 1 },
];

const AUTO_HOLD_MS = 6000;
const chapterAt = (v: number) => v < .175 ? 0 : v < .505 ? 1 : v < .845 ? 2 : 3;

/** Keep the original hero copy, branding and actions intact; only the immersive
 * scene and optional scroll chapters are added. Progress reverses with scroll. */
export function CinematicHeroExperience({ original, children, calm = false }: { original: boolean; children: ReactNode; calm?: boolean }) {
  const hero = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const lastScrollProgress = useRef(0);
  const reduced = !!useReducedMotion();
  const [stage, setStage] = useState(0);
  const [isStill, setIsStill] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const sceneProgress = useMotionValue(0);
  const loopFade = useMotionValue(0);
  const staticMode = reduced || isStill;
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end end"] });
  const stillOpacity=useTransform(sceneProgress,[0,.08,.24],[1,1,0]);
  const explodeOpacity=useTransform(sceneProgress,[.08,.24,.49,.66],[0,1,1,0]);
  const explodeScale=useTransform(sceneProgress,[.08,.50],[1.09,1.01]);
  const activeOpacity=useTransform(sceneProgress,[.49,.70,1],[0,1,1]);
  const flightOpacity=useTransform(sceneProgress,[.53,.66,.83,.96],[0,1,1,0]);
  const flightScale=useTransform(sceneProgress,[.53,.95],[1.095,1.005]);
  const flightX=useTransform(sceneProgress,[.53,.91],[-28,14]);
  const futureOpacity=useTransform(sceneProgress,[.83,.98,1],[0,1,1]);
  const futureScale=useTransform(sceneProgress,[.83,1],[1.095,1.015]);
  const futureX=useTransform(sceneProgress,[.83,1],[24,0]);
  const activeScale=useTransform(sceneProgress,[.51,1],[1.02,1.05]);
  const stillScale=useTransform(sceneProgress,[0,.24],[1.01,1.04]);
  // Each copy panel finishes fading before the next begins. Backgrounds alone crossfade.
  const introOpacity = useTransform(sceneProgress,[0,.10,.16],[1,1,0]);
  const introY = useTransform(sceneProgress,[0,.16],[0,-12]);
  const engineeringOpacity=useTransform(sceneProgress,[.19,.25,.43,.49],[0,1,1,0]);
  const intelligenceOpacity=useTransform(sceneProgress,[.52,.58,.77,.83],[0,1,1,0]);
  const endOpacity=useTransform(sceneProgress,[.86,.94,1],[0,1,1]);
  const progressWidth=useTransform(sceneProgress,[0,1],["0%","100%"]);
  useMotionValueEvent(sceneProgress, "change", v => setStage(chapterAt(v)));

  // Idle playback changes only the artwork's timeline: it never scrolls the page.
  // Native scrolling or a chapter selection takes precedence immediately.
  function stopPlayback(snap = true) {
    sceneProgress.stop();
    loopFade.stop();
    loopFade.set(0);
    if (snap) sceneProgress.set(chapters[chapterAt(sceneProgress.get())].at);
    setIsPlaying(false);
  }
  useMotionValueEvent(scrollYProgress, "change", v => {
    if (Math.abs(v - lastScrollProgress.current) < .0001) return;
    lastScrollProgress.current = v;
    stopPlayback(false);
    sceneProgress.set(v);
  });

  useEffect(() => {
    const el = viewport.current;
    if (!el || original) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= .7), { threshold: .7 });
    observer.observe(el);
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [original]);

  useEffect(() => {
    if (staticMode || !isPlaying || !inView || !tabVisible || original) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      if (cancelled) return;
      timer = setTimeout(async () => {
        if (cancelled) return;
        const current = chapterAt(sceneProgress.get());
        if (current === chapters.length - 1) {
          // Return to the opening with one clean dissolve, not a rapid reverse
          // through every intervening chapter.
          await animate(loopFade, 1, { duration: .28, ease: "easeInOut" });
          if (cancelled) return;
          sceneProgress.set(0);
          await animate(loopFade, 0, { duration: .48, ease: "easeOut" });
        } else {
          await animate(sceneProgress, chapters[current + 1].at, { duration: .95, ease: "easeInOut" });
        }
        if (!cancelled) schedule();
      }, AUTO_HOLD_MS);
    };
    schedule();
    return () => {
      cancelled = true;
      clearTimeout(timer);
      sceneProgress.stop();
      loopFade.stop();
      loopFade.set(0);
    };
  }, [staticMode, isPlaying, inView, tabVisible, original, sceneProgress, loopFade]);

  useEffect(() => {
    if (staticMode) {
      sceneProgress.stop();
      sceneProgress.set(0);
      loopFade.set(0);
    }
  }, [staticMode, sceneProgress, loopFade]);
  useEffect(() => {
    document.documentElement.dataset.cinematicMotion = staticMode ? "off" : "on";
    return () => { delete document.documentElement.dataset.cinematicMotion; };
  }, [staticMode]);
  function go(at:number, advance=false) {
    const el=hero.current; if(!el) return;
    stopPlayback(false);
    const behavior = reduced ? "instant" : "smooth";
    if(staticMode || (advance&&at===1&&stage===3)){ if(at===1) window.scrollTo({top:el.getBoundingClientRect().bottom+window.scrollY,behavior});return;}
    const travel=el.offsetHeight-(el.firstElementChild as HTMLElement).offsetHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + travel * at;
    if (Math.abs(top - window.scrollY) < 1) sceneProgress.set(at);
    window.scrollTo({top,behavior});
  }
  if(original) return <section id="intro" className="relative min-h-screen flex items-center overflow-hidden">{children}</section>;
  return (
    <section id="intro" ref={hero} className={`engineering-hero relative ${staticMode ? "engineering-static" : ""} ${calm?"engineering-hero-calm":""}`} aria-label="VizionMinds Technology Group cinematic introduction">
      <div ref={viewport} className="engineering-viewport" data-stage={staticMode?0:stage}>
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
        <motion.div className="engineering-intro" onFocusCapture={() => stopPlayback()} style={staticMode?undefined:{opacity:introOpacity,y:introY,display:stage===0?"flex":"none",pointerEvents:stage===0?"auto":"none"}} aria-hidden={!staticMode && stage!==0} {...(stage!==0&&!staticMode?{inert:""}:{})}>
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
          <motion.div className="engineering-chapter engineering-future-chapter" onFocusCapture={() => stopPlayback()} style={{opacity:endOpacity,display:stage===3?"flex":"none",pointerEvents:stage===3?"auto":"none"}} aria-hidden={stage!==3}>
            <div className="engineering-chapter-copy">
              <p className="engineering-kicker"><span/> Research into technology</p>
              {!calm && <p className="engineering-inline-concept">Concept visualisation</p>}
              <h2>From research<br/>to reality.</h2>
              <p>From intelligent sensing to renewable energy and connected infrastructure, our vision is to transform research into technology that works in the real world.</p>
              <Link to="/platforms" tabIndex={stage===3?0:-1} className="engineering-cta">Explore our platforms <ArrowRight size={18}/></Link>
            </div>
          </motion.div>
        </>}

        {(staticMode||calm||stage<2) && <p className="engineering-concept">Engineering core · Concept visualisation</p>}
        {!staticMode && <motion.div className="engineering-loop-fade" style={{opacity:loopFade}} aria-hidden="true"/>}
        <div className="engineering-controls">
          {staticMode ? <button type="button" className="engineering-scroll" onClick={()=>go(1)}><ChevronDown size={18}/> Continue</button> :
          <button type="button" className="engineering-scroll" onClick={()=>go(chapters[Math.min(stage+1,3)].at,true)}><ChevronDown size={18}/> {stage===3?"Continue to homepage":"Scroll to explore"}</button>}
          {!staticMode && <button className="engineering-autoplay" type="button" onClick={()=>isPlaying?stopPlayback():setIsPlaying(true)} aria-label={isPlaying?"Pause automatic hero transitions":"Play automatic hero transitions"} title={isPlaying?"Pause automatic transitions":"Play automatic transitions"}>{isPlaying?<Pause size={15}/>:<Play size={15}/>} <span>{isPlaying?"Pause":"Play"}</span></button>}
          {!reduced && <button className="engineering-still" type="button" onClick={()=>{ if(!isStill) {stopPlayback(); window.scrollTo({top:hero.current?.offsetTop||0,behavior:"auto"});} else {setIsPlaying(true);} setIsStill(v=>!v); }} aria-pressed={isStill}>{isStill?"Enable motion":"Reduce motion"}</button>}
        </div>
        {!staticMode && <div className="engineering-timeline" aria-label="Hero chapters">
          <div className="engineering-progress"><motion.div style={{width:progressWidth}}/></div>
          {chapters.map((c,i)=><button key={c.title} type="button" onClick={()=>go(c.at)} aria-current={stage===i?"step":undefined} className={stage===i?"active":""}><span/>{c.title}</button>)}
        </div>}
      </div>
    </section>
  );
}
