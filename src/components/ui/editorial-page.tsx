import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import "./editorial-page.css";

type Action = { label: string; href: string };
export function EditorialAction({label,href,secondary=false}:Action & {secondary?:boolean}) {
  const cls = "vm-ed-button" + (secondary ? " vm-ed-button-secondary" : "");
  if(href.startsWith("#")) return <a className={cls} href={href}>{label}</a>;
  if(href.startsWith("https://")) return <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
  return <Link className={cls} to={href}>{label}</Link>;
}
export function EditorialHero({title,description,image,caption,actions,position="center",photo=false}:{title:string;description:string;image:string;caption:string;actions:Action[];position?:string;photo?:boolean}) {
  const root=useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:root,offset:["start start","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[0,42]);
  const scale=useTransform(scrollYProgress,[0,1],[1,1.065]);
  return <section id="intro" ref={root} className={"vm-ed-hero"+(photo?" vm-ed-photo-hero":"")}>
    <motion.img className="vm-ed-hero-art" src={image} alt="" decoding="async" fetchPriority="high" style={{objectPosition:position,y:reduced?0:y,scale:reduced?1:scale}}/>
    <div className="vm-ed-hero-shade" aria-hidden="true"/>
    <motion.div className="vm-ed-shell vm-ed-hero-inner" initial={reduced?false:{opacity:.25,y:12}} animate={{opacity:1,y:0}} transition={{duration:.33,ease:"easeOut"}}>
      <div className="vm-ed-hero-copy">
        <span className="vm-ed-redline" aria-hidden="true"/>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="vm-ed-actions">{actions.map((a,i)=><EditorialAction key={a.href} {...a} secondary={i>0}/>)}</div>
      </div>
    </motion.div>
    <div className="vm-ed-art-caption">{caption}</div>
  </section>;
}
export function EditorialBand({id,dark=false,className="",children}:{id?:string;dark?:boolean;className?:string;children:ReactNode}) {
  const reduced=useReducedMotion();
  return <section id={id} className={"vm-ed-band "+(dark?"vm-ed-dark ":"vm-ed-light ")+className}>
    <motion.div className="vm-ed-shell" initial={reduced?false:{opacity:.86,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.06}} transition={{duration:.25,ease:"easeOut"}}>{children}</motion.div>
  </section>;
}
export function EditorialHeading({title,description}:{title:string;description?:string}) {
  return <div className="vm-ed-heading">
    <div><span className="vm-ed-redline" aria-hidden="true"/><h2>{title}</h2></div>
    {description&&<p>{description}</p>}
  </div>;
}
export function EditorialFigure({src,alt,caption="Concept visualisation",position="center",className=""}:{src:string;alt:string;caption?:string;position?:string;className?:string}) {
  return <figure className={"vm-ed-figure "+className}><div><img src={src} alt={alt} style={{objectPosition:position}} loading="lazy" decoding="async" width={1600} height={900}/></div><figcaption>{caption}</figcaption></figure>;
}
