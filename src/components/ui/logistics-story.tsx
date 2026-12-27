import { useEffect,useRef,useState,type ReactNode } from "react";
import { motion,useScroll,useTransform,useMotionValueEvent,useReducedMotion,type MotionValue } from "framer-motion";
import { ChevronDown } from "lucide-react";
import "./logistics-story.css";
type Pt=[number,number];
type Segment=[Pt,Pt,Pt,Pt];
// One continuous physical route, expressed in the pixels of the original
// aerial logistics image. The orientation always follows its tangent.
const route:Segment[]=[
 [[715,280],[715,333],[715,377],[715,409]],
 [[715,409],[715,444],[758,430],[805,430]],
 [[805,430],[935,425],[1103,435],[1174,430]],
 [[1174,430],[1264,430],[1300,495],[1300,568]],
 [[1300,568],[1300,598],[1300,615],[1300,625]]
];
const spans=[.17,.15,.36,.24,.08];
function point(t:number):{x:number;y:number;angle:number}{
 t=Math.max(0,Math.min(1,t));let start=0;
 for(let i=0;i<route.length;i++){
   const end=start+spans[i];if(t<=end||i===route.length-1){const u=(t-start)/spans[i],k=1-u,[a,b,c,d]=route[i];
     const x=k*k*k*a[0]+3*k*k*u*b[0]+3*k*u*u*c[0]+u*u*u*d[0],y=k*k*k*a[1]+3*k*k*u*b[1]+3*k*u*u*c[1]+u*u*u*d[1];
     const dx=3*k*k*(b[0]-a[0])+6*k*u*(c[0]-b[0])+3*u*u*(d[0]-c[0]),dy=3*k*k*(b[1]-a[1])+6*k*u*(c[1]-b[1])+3*u*u*(d[1]-c[1]);
     return {x,y,angle:Math.atan2(dy,dx)};
   }start=end;
 }return {x:1300,y:625,angle:Math.PI/2};
}
function LogisticsCanvas({progress,enabled}:{progress:MotionValue<number>,enabled:boolean}){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext("2d");if(!ctx)return;
    const bg=new Image(),truck=new Image();bg.src="/models/logistics/corridor.webp";truck.src="/models/logistics/truck.webp";let pending=0,w=0,h=0,visible=true,disposed=false;
    function render(){
      pending=0;if(disposed||!visible||!w||!h||!bg.complete||!bg.naturalWidth||!truck.complete||!truck.naturalWidth)return;
      const t=enabled?progress.get():0, p=point(t);
      const s=Math.max(w/941,h/1672)*1.06;
      // Track the physical asset with a small eased camera move, clamped to the real image bounds.
      const px=941-p.y,py=p.x;
      const ox=Math.min(0,Math.max(w-941*s,w*.57-px*s)),oy=Math.min(0,Math.max(h-1672*s,h*(.24+.51*t)-py*s));
      ctx!.clearRect(0,0,w,h);ctx!.save();ctx!.translate(ox+941*s,oy);ctx!.scale(s,s);ctx!.rotate(Math.PI/2);ctx!.drawImage(bg,0,0,1672,941);
      const show=Math.max(0,Math.min(1,(t-.10)/.16));
      if(show){
        ctx!.globalAlpha=.6*show;ctx!.strokeStyle="#76c3ff";ctx!.lineWidth=2.1;ctx!.setLineDash([7,9]);ctx!.beginPath();const start=point(0);ctx!.moveTo(start.x,start.y);
        for(let j=1;j<=90;j++){const q=point(j/90);ctx!.lineTo(q.x,q.y);}
        ctx!.stroke();ctx!.setLineDash([]);ctx!.globalAlpha=show;
        ctx!.strokeStyle="#36a8ff";ctx!.lineWidth=3.5;ctx!.shadowColor="#168bff";ctx!.shadowBlur=12;ctx!.beginPath();ctx!.moveTo(start.x,start.y);
        for(let j=1;j<=90*t;j++){const q=point(j/90);ctx!.lineTo(q.x,q.y);}ctx!.lineTo(p.x,p.y);ctx!.stroke();ctx!.shadowBlur=0;
        for(const mark of [0,1]){const q=point(mark);ctx!.beginPath();ctx!.strokeStyle=mark===1?"#a5d7ff":"#6a9dbd";ctx!.lineWidth=1.5;ctx!.arc(q.x,q.y,11,0,2*Math.PI);ctx!.stroke();}
      }
      ctx!.globalAlpha=1;ctx!.translate(p.x,p.y);ctx!.rotate(p.angle);
      const tw=154,th=tw*truck.naturalHeight/truck.naturalWidth;
      ctx!.shadowColor="#02070d";ctx!.shadowBlur=8;ctx!.shadowOffsetY=2;ctx!.drawImage(truck,-tw/2,-th/2,tw,th);ctx!.shadowBlur=0;ctx!.shadowOffsetY=0;
      if(show){ctx!.globalAlpha=show;ctx!.strokeStyle="#80cbff";ctx!.lineWidth=1.4;ctx!.setLineDash([6,5]);ctx!.strokeRect(-tw/2-7,-th*.30-4,tw+14,th*.60+8);ctx!.setLineDash([]);
        ctx!.fillStyle="#9ce2ff";ctx!.beginPath();ctx!.arc(0,0,3.5,0,2*Math.PI);ctx!.fill();}
      ctx!.restore();canvas.dataset.journey=t.toFixed(3);
    }
    const schedule=()=>{if(!pending&&!disposed&&visible)pending=requestAnimationFrame(render);};
    const resize=()=>{const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1500000/(r.width*r.height)));w=canvas.width=Math.round(r.width*dpr);h=canvas.height=Math.round(r.height*dpr);schedule();};
    const ro=new ResizeObserver(resize);ro.observe(canvas);const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)schedule();});io.observe(canvas);
    bg.onload=truck.onload=schedule;const off=progress.on("change",schedule);resize();
    return()=>{disposed=true;ro.disconnect();io.disconnect();off();cancelAnimationFrame(pending);bg.onload=truck.onload=null;};
  },[progress,enabled]);
  return <canvas ref={ref} className="logistics-canvas" aria-hidden="true"/>;
}
export function LogisticsStory({children}:{children:ReactNode}){
  const root=useRef<HTMLElement>(null);const {scrollYProgress:p}=useScroll({target:root,offset:["start start","end end"]});
  const [stage,setStage]=useState(0),[stopped,setStopped]=useState(false);const reduced=useReducedMotion(),still=!!reduced||stopped;
  useMotionValueEvent(p,"change",t=>setStage(t<.28?0:t<.70?1:2));
  const viewTilt=useTransform(p,[0,.17,.37,.59,.81,1],[0,0,22,22,0,0]);
  const viewScale=useTransform(p,[0,.17,.37,.59,.81,1],[1,1,1.19,1.19,1,1]);
  const fade0=useTransform(p,[0,.19,.28],[1,1,0]),fade1=useTransform(p,[.28,.36,.61,.70],[0,1,1,0]),fade2=useTransform(p,[.70,.81,1],[0,1,1]);
  const go=(t:number)=>{const el=root.current;if(!el)return;const viewport=el.firstElementChild as HTMLElement;window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+(el.offsetHeight-viewport.offsetHeight)*t,behavior:"instant"});};
  return <section ref={root} id="intro" className={"logistics-story"+(still?" logistics-still":"")} aria-label="Digital twin logistics concept">
    <div className="logistics-viewport">
      <div className="logistics-art"><motion.div className="logistics-camera" style={{rotateX:still?0:viewTilt,scale:still?1:viewScale,transformPerspective:1400}}><LogisticsCanvas progress={p} enabled={!still}/></motion.div></div>
      <div className="logistics-shade" aria-hidden="true"/>
      <motion.div className="logistics-copy logistics-intro" style={{opacity:still?1:fade0,pointerEvents:still||stage===0?"auto":"none"}} aria-hidden={!still&&stage!==0}>{children}</motion.div>
      {!still&&<>
      <motion.div className="logistics-copy logistics-chapter" style={{opacity:fade1}} aria-hidden={stage!==1}>
        <p className="logistics-kicker">Physical asset → digital representation</p>
        <h2>One journey.<br/>Two representations.</h2>
        <p>Position and condition signals can connect a moving physical asset to its digital model.</p>
      </motion.div>
      <motion.div className="logistics-copy logistics-chapter" style={{opacity:fade2}} aria-hidden={stage!==2}>
        <p className="logistics-kicker">From signals to decisions</p>
        <h2>Understand<br/>what happens next.</h2>
        <p>A digital twin can help researchers explore operational scenarios, identify anomalies and plan interventions before they are made physically.</p>
      </motion.div>
      <div className="logistics-route-label" aria-hidden="true"><span/>{["Overhead · departure","Perspective · mirrored position","Overhead · arrival"][stage]}</div>
      </>}
      <div className="logistics-controls">
        <span>Logistics concept · Illustrative route, not live data</span>
        {!still&&<div className="logistics-steps" aria-label="Logistics chapters">{[["Depart",0],["Mirror",.48],["Arrive",.95]].map(([label,t],i)=><button key={label} type="button" onClick={()=>go(Number(t))} aria-current={stage===i?"step":undefined}>{label}</button>)}</div>}
        {!reduced&&<button type="button" onClick={()=>{if(!stopped)go(0);setStopped(v=>!v);}} aria-pressed={stopped}>{stopped?"Enable motion":"Reduce motion"}</button>}
      </div>
      {!still&&<button className="logistics-next" onClick={()=>stage===2?window.scrollTo({top:(root.current?.getBoundingClientRect().bottom||0)+window.scrollY,behavior:"instant"}):go(stage===0?.48:.95)}><ChevronDown size={16}/>{stage===2?"Continue to research":"Scroll to follow"}</button>}
    </div>
  </section>
}
