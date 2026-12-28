import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import "./photographic-hero.css";

export type HeroTone = "light" | "dark";
type Scene = {
  id: string;
  label: string;
  title: string;
  description: string;
  tone: HeroTone;
  action: string;
  href: string;
  secondary: string;
  secondaryHref: string;
  video?: string;
};
const scenes: Scene[] = [
  { id: "robotics", label: "Robotics", title: "Engineering intelligence.", description: "Research-led technology for intelligent, resilient systems.", tone: "light", action: "Explore our technology", href: "/platforms", secondary: "Discover our research", secondaryHref: "/research" },
  { id: "software", label: "Software", title: "Software engineered for what’s next.", description: "Enterprise software, web applications and intelligent digital solutions.", tone: "light", action: "Explore software services", href: "/services#intelligent-software", secondary: "Discuss your project", secondaryHref: "/contact" },
  { id: "microchip", label: "Microelectronics", title: "Intelligence begins here.", description: "Exploring the foundations of resilient connected technology, from sensing to RF and intelligent systems.", tone: "dark", action: "Discover our engineering", href: "/services", secondary: "Research & innovation", secondaryHref: "/research" },
  { id: "drone", label: "Autonomous systems", title: "Intelligence in motion.", description: "Exploring autonomous systems, aerial sensing and resilient connectivity.", tone: "dark", action: "Explore our technology", href: "/services", secondary: "Our research", secondaryHref: "/research" },
  { id: "infrastructure", label: "Smart infrastructure", title: "The world, intelligently connected.", description: "From digital models to real-world engineering.", tone: "dark", action: "Explore Digital Twin", href: "/platforms/digital-twin", secondary: "See our platforms", secondaryHref: "/platforms" },
  { id: "digital-twin", label: "Digital Twin", title: "Reality meets intelligence.", description: "Understand, simulate and connect physical systems.", tone: "dark", action: "Explore Digital Twin", href: "/platforms/digital-twin", secondary: "Our research", secondaryHref: "/research" },
];
const HOLD_MS = 6000;
const plate = (scene: Scene) => `/hero-concepts/${scene.id}.webp`;

/** One photographic viewport; autoplay does not move or intercept the page. */
export function PhotographicHero({ onToneChange }: { onToneChange: (tone: HeroTone | null) => void }) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const systemReduced = !!useReducedMotion();
  const [motionReduced, setMotionReduced] = useState(false);
  const reduced = systemReduced || motionReduced;
  const [copyFocused, setCopyFocused] = useState(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const [videoReady, setVideoReady] = useState(false);
  const scene = scenes[active];
  const running = playing && !copyFocused && inView && visible && !reduced;
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const pan = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const manualScale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio > .56), { threshold: [.56] });
    observer.observe(element);
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);

  useEffect(() => { onToneChange(inView ? scene.tone : null); return () => onToneChange(null); }, [inView, scene.tone, onToneChange]);
  useEffect(() => {
    const html = document.documentElement;
    const old = html.dataset.cinematicMotion;
    html.dataset.cinematicMotion = reduced ? "off" : "on";
    return () => { if (old === undefined) delete html.dataset.cinematicMotion; else html.dataset.cinematicMotion = old; };
  }, [reduced]);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive(i => (i + 1) % scenes.length), HOLD_MS);
    return () => clearTimeout(timer);
  }, [running, active]);

  // Load the adjacent plate early so dissolves never reveal a blank stage.
  useEffect(() => {
    const next = new Image();
    next.src = plate(scenes[(active + 1) % scenes.length]);
  }, [active]);

  const choose = useCallback((index: number) => {
    setActive(index);
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (running) el.play().catch(() => {});
    else el.pause();
  }, [running, active, videoReady]);

  const togglePlayback = () => setPlaying(v => !v);
  const toggleMotion = () => {
    if (!systemReduced) setMotionReduced(v => !v);
  };

  return (
    <section ref={root} id="intro" className={`vm-photo-hero${reduced ? " vm-photo-hero-reduced" : ""}`} aria-label="VizionMinds Technology Group cinematic introduction">
      <div ref={viewport} className={`vm-photo-stage vm-photo-${scene.tone}`} data-scene={scene.id} data-playing={running ? "true" : "false"}>
        <div className="vm-photo-art" aria-hidden="true">
          <AnimatePresence initial={false} mode="sync">
            <motion.div key={scene.id} className={`vm-photo-shot vm-photo-shot-${scene.id}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced ? 0 : .6, ease:[.2,.7,.2,1]}}>
              <motion.div className="vm-photo-camera" style={reduced ? undefined : {y:pan,scale:manualScale}}>
                <img className="vm-photo-image" src={plate(scene)} width={1672} height={941} alt="" fetchPriority={active===0?"high":"auto"} decoding="async" />
                {scene.video && !reduced && <video key={scene.video} ref={video} className={`vm-photo-video${videoReady?" is-ready":""}`} src={scene.video} poster={plate(scene)} muted playsInline preload="metadata" onLoadedData={()=>setVideoReady(true)} onError={()=>setVideoReady(false)} />}
              </motion.div>
              <div className="vm-photo-shade"/>
              <div className="vm-photo-light" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="vm-photo-content">
          <AnimatePresence initial={false} mode="wait">
            <motion.div key={scene.id} className="vm-photo-copy" initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-6}} transition={{duration:reduced?0:.28}} onFocusCapture={()=>setCopyFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setCopyFocused(false)}}>
              <h1>{scene.title}</h1>
              {(active===0 || scene.id==="software") && <span className="vm-photo-redline" aria-hidden="true"/>}
              <p>{scene.description}</p>
              <div className="vm-photo-actions">
                <Link className="vm-photo-primary" to={scene.href}>{scene.action}<ArrowRight size={18}/></Link>
                <Link className="vm-photo-secondary" to={scene.secondaryHref}>{scene.secondary}</Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="vm-photo-concept">Concept visualisation</p>
      </div>
      <div className="vm-photo-controls" data-playing={running ? "true" : "false"}>
        <div className="vm-photo-control-left">
          <button type="button" className="vm-photo-play" disabled={reduced} aria-label={playing&&!reduced?"Pause automatic hero transitions":"Play automatic hero transitions"} onClick={togglePlayback}>
            {playing&&!reduced?<Pause size={16}/>:<Play size={16}/>}<span>{playing&&!reduced?"Pause":"Play"}</span>
          </button>
        </div>
        <div className="vm-photo-chapters" role="group" aria-label="Hero scenes">
          {scenes.map((s,i)=><button type="button" key={s.id} aria-current={i===active?"step":undefined} aria-label={`Show ${s.label} scene`} className={i===active?"active":""} onClick={()=>choose(i)}><span className="vm-photo-chapter-line"/><span className="vm-photo-chapter-label">{s.label}</span></button>)}
        </div>
        <button type="button" className="vm-photo-motion" aria-pressed={reduced} disabled={systemReduced} title={systemReduced?"Your device prefers reduced motion":undefined} onClick={toggleMotion}>{systemReduced?"Reduced motion":motionReduced?"Enable motion":"Reduce motion"}</button>
      </div>
    </section>
  );
}
