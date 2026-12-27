import { lazy, Suspense, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import "./neural-physics-hero.css";
const NeuralField=lazy(()=>import("./neural-field"));
export function NeuralPhysicsHero({children}:{children:ReactNode}){
  const [paused,setPaused]=useState(false),[ready,setReady]=useState(false),reduced=useReducedMotion();
  return <section id="intro" className="neural-physics-hero">
    <div className="neural-field-art" aria-hidden="true">
      <div className="neural-field-glow"/>
      {!ready&&<div className="neural-field-fallback"/>}
      <Suspense fallback={null}><NeuralField paused={paused||!!reduced} onReady={()=>setReady(true)}/></Suspense>
    </div>
    <div className="neural-field-shade" aria-hidden="true"/>
    <div className="neural-overview">{children}</div>
    <div className="neural-field-footer">
      <span>{ready?"Neural field · Concept visualisation":"Concept visualisation"}</span>
      {ready&&!reduced&&<><span className="neural-field-instruction">{paused?"Motion paused":"Move across the field to disturb the particles"}</span><button type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?"Resume motion":"Pause motion"}</button></>}
    </div>
  </section>
}
