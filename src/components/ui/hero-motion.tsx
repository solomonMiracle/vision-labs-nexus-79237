import { useEffect, useState, type RefObject } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

/** A single visible/paused state for the photographic hero's artwork, not its text. */
export function useHeroMotion(ref: RefObject<HTMLElement>) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const hero = ref.current;
    if (!hero || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .01 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [ref]);
  useEffect(() => {
    const update = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return {
    reduced: !!reduced,
    paused,
    state: reduced ? "reduced" : paused || !visible || !tabVisible ? "paused" : "playing",
    toggle: () => setPaused(p => !p)
  };
}
export function HeroMotionControl({ motion }: { motion: ReturnType<typeof useHeroMotion> }) {
  if (motion.reduced) return null;
  return <button type="button" className="vm-hero-motion-control" onClick={motion.toggle}
    aria-label={motion.paused ? "Resume hero animation" : "Pause hero animation"} aria-pressed={motion.paused}>
    {motion.paused ? <Play size={15} aria-hidden="true"/> : <Pause size={15} aria-hidden="true"/>}
    <span>{motion.paused ? "Resume motion" : "Pause motion"}</span>
  </button>;
}
