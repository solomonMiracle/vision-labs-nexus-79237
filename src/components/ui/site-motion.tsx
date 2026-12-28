import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./site-motion.css";

/** Entry cues affect artwork and accent rules, not the position of readable text.
 * The one-shot observer never blocks rendering, navigation, or native scrolling. */
export function SiteMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const seen = new WeakSet<Element>();
    const targets = [
      ".vm-ed-figure img", ".vm-ed-tile img", ".enterprise-innovation-image img",
      ".vm-home-evidence-photo img", ".vm-home-flagship-art img",
      ".vm-ed-redline", ".vm-home-redline", ".vm-route-eyebrow i",
      ".vm-ed-three > div", ".vm-home-impact-links > a",
      ".vm-service-directory > div", ".vm-publication-list article",
      ".vm-impact-uel figure img", ".vm-impact-academic-photo img",
      ".research-proposal-copy", ".marketing-scene-inner figure img"
    ].join(",");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (document.documentElement.dataset.cinematicMotion !== "off" && !reduced.matches) {
          entry.target.classList.add("vm-motion-entered");
        }
      }
    }, { rootMargin: "0px 0px -12px 0px", threshold: .07 });
    let frame = 0;
    const collect = () => {
      frame = 0;
      for (const el of document.querySelectorAll(targets)) {
        if (seen.has(el)) continue;
        seen.add(el);
        observer.observe(el);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(collect); };
    const mutations = new MutationObserver(schedule);
    mutations.observe(document.getElementById("root") || document.body,{childList:true,subtree:true});
    collect();
    return () => { if(frame)cancelAnimationFrame(frame); observer.disconnect(); mutations.disconnect(); };
  }, [pathname]);
  return null;
}
