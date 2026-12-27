import { useEffect, useRef, type ReactNode } from "react";
import "./cinematic-journey.css";

const chapters = [
  ["intro", "Introduction"], ["research", "Research"], ["technology", "Technology film"], ["build", "Platforms"],
  ["projects-evidence", "Evidence"], ["engineering", "Engineering methods"],
  ["capabilities", "Capabilities"], ["validation", "Validation"],
  ["impact", "Impact"], ["mission", "Our mission"], ["connect", "Connect"],
];

const calmChapters = chapters.filter(([id]) => !["engineering","capabilities","validation","mission"].includes(id));

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function CinematicScene({ id, image, children, side = "right", footer = false, film }: { id: string; image?: string; children: ReactNode; side?: "left" | "right"; footer?: boolean; film?: "drone" | "energy" | "satellite" }) {
  return <section id={id} data-cinematic-scene className={`cinematic-scene cinematic-${side}${footer ? " cinematic-footer" : ""}`}>
    <div className="cinematic-scene-stage">
      {footer && <div className="cinematic-footer-orbit" aria-hidden="true"><div className="footer-orbit-ring orbit-ring-1"/><div className="footer-orbit-ring orbit-ring-2"/><img src="/heritage-globe.webp" alt="" width={135} height={135} loading="lazy" decoding="async" /></div>}
      {image && <div className="cinematic-scene-visual" aria-hidden="true" data-film={film}><img src={image} alt="" loading="lazy" decoding="async" width="1360" height="768" /></div>}
      <div className="cinematic-scene-shade" aria-hidden="true" />
      <div className="cinematic-scene-content">{children}</div>
      {image && <span className="cinematic-scene-caption">Concept visualisation</span>}
    </div>
  </section>;
}

export function CinematicJourney({ children, showRail = true, continuous = false, calm = false }: { children: ReactNode; showRail?: boolean; continuous?: boolean; calm?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const scenes = Array.from(el.querySelectorAll<HTMLElement>("[data-cinematic-scene]"));
    const markers = (calm ? calmChapters : chapters).map(([id]) => document.getElementById(id));
    // Other marketing page introductions share the same cinematic camera movement.
    const routeIntro = Array.from(el.children).find((c):c is HTMLElement=>c instanceof HTMLElement&&c.tagName==="SECTION"&&!c.hasAttribute("data-cinematic-scene")&&c.id!=="intro"&&!c.classList.contains("physical-film"));
    if(routeIntro&&continuous&&!calm)routeIntro.classList.add("cinematic-route-intro");
    const detailGroups = new Map<HTMLElement,HTMLElement[]>();
    const buttons = Array.from(rail.current?.querySelectorAll<HTMLAnchorElement>("a") || []);
    let frame = 0, previous = -1;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const reduce = preference.matches || document.documentElement.dataset.cinematicMotion === "off";
      const measurements = scenes.map(scene => ({scene, rect: scene.getBoundingClientRect(), stage: scene.firstElementChild as HTMLElement}));
      const positions = markers.map(marker => marker?.getBoundingClientRect().top ?? Infinity);
      const introRect=routeIntro?.getBoundingClientRect();
      // All scroll measurements happen before changing presentation styles.
      const detailReads=new Map<HTMLElement,number[]>();
      if(continuous&&!calm)for(const {scene,rect} of measurements) {
        if(rect.top>vh*1.15||rect.bottom<-vh*.15)continue;
        detailReads.set(scene,(detailGroups.get(scene)||[]).map(item=>item.getBoundingClientRect().top));
      }
      if(routeIntro&&introRect&&continuous&&!calm){
        const q=reduce?0:clamp(-introRect.top/Math.max(1,introRect.height));
        routeIntro.style.setProperty("--route-hero-progress",String(q));
        routeIntro.style.setProperty("--route-hero-scale",String(1.02+q*.17));
        routeIntro.style.setProperty("--route-hero-pan",`${q*25}px`);
      }
      let active = 0;
      positions.forEach((p,i) => { if(p <= vh * .48) active = i; });
      if (progress.current) progress.current.style.transform = `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`;
      if (active !== previous) {
        buttons.forEach((button,i) => i === active ? button.setAttribute("aria-current","step") : button.removeAttribute("aria-current"));
        previous = active;
      }
      for (const {scene,rect,stage} of measurements) {
        if (rect.top > vh*1.15 || rect.bottom < -vh*.15) continue;
        const reveal = reduce ? 1 : clamp((vh - rect.top) / (vh * (calm ? .30 : .64)));
        const t = reduce ? .5 : clamp((vh - rect.top) / (vh + rect.height));
        const r = reveal * reveal * (3 - 2*reveal);
        // All chapters share the same reversible timeline. Native scroll is never intercepted.
        scene.style.setProperty("--scene-reveal", String(r));
        if (calm) { scene.style.setProperty("--scene-shift", `${(1-r)*12}px`); continue; }
        const pinned = reduce ? .5 : clamp((64 - rect.top) / Math.max(1, rect.height - stage.offsetHeight));
        const exit = reduce ? 0 : clamp((64 - rect.bottom + Math.min(vh,stage.offsetHeight)*.28) / (vh*.38));
        scene.style.setProperty("--scene-shift", `${(1-r)*(continuous?56:22)-exit*18}px`);
        scene.style.setProperty("--scene-light",String(reduce?1:.62+.38*r));
        scene.style.setProperty("--scene-film-offset",`${(1-r)*38-exit*18}px`);
        scene.style.setProperty("--scene-scale", String(continuous ? 1.18 - t*.16 : 1.04+Math.abs(t-.5)*.1));
        scene.style.setProperty("--scene-pan", `${(t-.5)*(continuous?84:24)}px`);
        scene.style.setProperty("--scene-progress",String(t));
        scene.style.setProperty("--scene-depth",String(reduce?0:Math.sin(t*Math.PI)*4));
        scene.style.setProperty("--scene-elevation",`${reduce?0:(.5-t)*38}px`);
        scene.style.setProperty("--scene-pin",String(pinned));
        scene.style.setProperty("--scene-exit",String(exit));
        if (continuous && !calm) {
          const items=detailGroups.get(scene)||[],tops=detailReads.get(scene)||[];
          items.forEach((item,i)=>{
            const a=reduce?1:clamp((vh-(tops[i]??vh))/(vh*.43));
            const eased=a*a*(3-2*a);
            item.style.setProperty("--detail-reveal",String(eased));
            item.style.setProperty("--detail-offset",`${(1-eased)*(32+(i%3)*10)}px`);
            item.style.setProperty("--detail-scale",String(1.075-eased*.075));
          });
        }
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    // A brief sticky beat on wide screens, measured against each chapter's content.
    const measure = () => {
      const vh = window.innerHeight;
      scenes.forEach(scene => {
        const stage = scene.firstElementChild as HTMLElement;
        scene.style.setProperty("--scene-sticky-top", `${Math.min(64, vh - stage.offsetHeight)}px`);
      });
      schedule();
    };
    if (continuous && !calm) scenes.forEach(scene=>{
      const content=scene.querySelector<HTMLElement>(".cinematic-scene-content");
      const items=Array.from(content?.querySelectorAll<HTMLElement>("h2, figure, .grid > div, .grid > article, .grid > a, .heritage-footer-logo")||[]);
      items.forEach(item=>item.classList.add("cinematic-motion-detail"));
      detailGroups.set(scene,items);
    });
    const resizeObserver = new ResizeObserver(measure);
    scenes.forEach(scene => resizeObserver.observe(scene.firstElementChild as HTMLElement));
    measure();
    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, {attributes:true, attributeFilter:["data-cinematic-motion"]});
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule, {passive:true});
    preference.addEventListener("change", schedule);
    schedule();
    return () => { if(frame) cancelAnimationFrame(frame); observer.disconnect(); resizeObserver.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); preference.removeEventListener("change",schedule); };
  }, [continuous, calm]);
  return <div ref={root} className={`cinematic-journey${continuous?" cinematic-journey-continuous":""}${calm?" cinematic-journey-calm":""}`}>
    <div className="cinematic-page-progress" aria-hidden="true"><div ref={progress}/></div>
    {showRail && <nav ref={rail} aria-label="Homepage chapters" className="cinematic-page-rail">
      {(calm ? calmChapters : chapters).map(([id,title]) => <a href={`#${id}`} key={id} title={title} onClick={event => { const target=document.getElementById(id); if(target){ event.preventDefault(); target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"}); history.replaceState(null,"",`#${id}`); } }}><span className="cinematic-rail-label">{title}</span><span className="cinematic-rail-dot" /></a>)}
    </nav>}
    {children}
  </div>;
}
