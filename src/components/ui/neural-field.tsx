import { useEffect, useRef } from "react";

function randomGenerator(){let state=9367;return()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};}
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));

/** A real local spring-damper simulation, rendered with Canvas 2D to run
 * smoothly on integrated graphics or when WebGL is unavailable. */
export default function NeuralField({paused,onReady}:{paused:boolean;onReady:()=>void}){
  const host=useRef<HTMLDivElement>(null);const pause=useRef(paused);pause.current=paused;
  const wake=useRef<()=>void>(()=>{});const ready=useRef(onReady);ready.current=onReady;
  useEffect(()=>{wake.current();},[paused]);
  useEffect(()=>{
    const el=host.current;if(!el)return;
    const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{alpha:true});if(!ctx)return;el.appendChild(canvas);
    const count=el.clientWidth<580?15000:38000,rnd=randomGenerator(),pos=new Float32Array(count*3),vel=new Float32Array(count*3),seed=new Float32Array(count),ridge=new Float32Array(count);
    for(let i=0;i<count;i++){
      const side=i%2===0?-1:1,y=rnd()*2-1,angle=rnd()*Math.PI*2,cross=Math.sqrt(1-y*y);
      const f=angle*10+Math.sin(y*8)*2.2;
      const fold=.09*Math.sin(f)+.041*Math.cos(y*19+angle*5),surface=(rnd()<.89?.91+rnd()*.09:.62+rnd()*.30)*(1+fold);
      const profile=1-.16*y*y+.075*Math.sin(y*5);
      pos[3*i]=side*(.045+.68*cross*(1+Math.cos(angle))*profile*surface)+(rnd()-.5)*.013;
      pos[3*i+1]=0.95*y*(1+.075*Math.cos(angle*2))*surface+(rnd()-.5)*.014;
      pos[3*i+2]=.91*cross*Math.sin(angle)*surface+.09*Math.sin(y*3);
      seed[i]=rnd();ridge[i]=Math.pow(.5+.5*Math.sin(f),1.6);
    }
    const home=pos.slice();
    let pixels:ImageData|null=null,w=0,h=0,scale=1,pointerX=100,pointerY=100,pointerDX=0,pointerDY=0,lastMove=-1e6,inside=false;
    let frame=0,lastFrame=0,visible=true,disposed=false,yaw=.13,pitch=-.09,targetYaw=.13,targetPitch=-.09;
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    function resize(){
      const cw=el.clientWidth,ch=el.clientHeight;if(!cw||!ch)return;
      const dpr=Math.min(window.devicePixelRatio||1,1.35,Math.sqrt(760000/(cw*ch)));
      w=canvas.width=Math.round(cw*dpr);h=canvas.height=Math.round(ch*dpr);scale=Math.min(w*.282,h*.36);pixels=ctx!.createImageData(w,h);render(performance.now());schedule();
    }
    function plot(data:Uint8ClampedArray,index:number,red:number,green:number,blue:number,alpha:number){
      if(index<0||index>=data.length-3)return;
      const a=data[index+3],out=Math.min(255,a+alpha);
      if(!out)return;
      data[index]=(data[index]*a+red*alpha)/out;
      data[index+1]=(data[index+1]*a+green*alpha)/out;
      data[index+2]=(data[index+2]*a+blue*alpha)/out;
      data[index+3]=out;
    }
    function render(now:number){
      if(!pixels)return;
      const data=pixels.data;data.fill(0);
      const sy=Math.sin(yaw),cy=Math.cos(yaw),sx=Math.sin(pitch),cx=Math.cos(pitch);
      for(let i=0,j=0;i<count;i++,j+=3){
        const x=pos[j],y=pos[j+1],z=pos[j+2],x1=x*cy+z*sy,z1=z*cy-x*sy,y1=y*cx-z1*sx,z2=y*sx+z1*cx;
        const perspective=4.8/(4.8-z2),px=Math.round(w*.5+x1*scale*perspective),py=Math.round(h*.5-y1*scale*perspective);
        if(px<2||px>=w-2||py<2||py>=h-2)continue;
        const front=clamp((z2+1)*.5,0,1),r=ridge[i],s=seed[i],glint=.83+.17*Math.sin(now*.0015+s*171),light=(.28+.72*front)*(.43+.57*r)*glint;
        let rr=142+110*light,gg=167+85*light,bb=215+40*light;
        if(s>.994){rr=255;gg=82;bb=105;}else if(s>.94){rr=55;gg=150;bb=255;}
        const alpha=(49+176*light)*Math.min(1,.45+Math.abs(x)*3)*(s>.94?1.25:1);
        const k=(py*w+px)*4;plot(data,k,rr,gg,bb,alpha);
        if(s>.65||w>850){plot(data,k-4,rr,gg,bb,alpha*.40);plot(data,k+4,rr,gg,bb,alpha*.40);plot(data,k-w*4,rr,gg,bb,alpha*.40);plot(data,k+w*4,rr,gg,bb,alpha*.40);}
      }
      ctx!.putImageData(pixels,0,0);
    }
    function move(e:PointerEvent){
      if(pause.current||preference.matches)return;
      const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
      if(x<0||x>1||y<0||y>1){inside=false;return;}
      const px=(x-.5)*w/scale,py=(.5-y)*h/scale;
      pointerDX=inside?clamp((px-pointerX)*24,-3,3):0;pointerDY=inside?clamp((py-pointerY)*24,-3,3):0;
      pointerX=px;pointerY=py;inside=true;lastMove=performance.now();targetYaw=.13+(x-.5)*.22;targetPitch=-.09+(y-.5)*.18;schedule();
    }
    const leave=()=>{inside=false;targetYaw=.13;targetPitch=-.09;};
    const owner=el.closest("section")||el;owner.addEventListener("pointermove",move as EventListener,{passive:true});owner.addEventListener("pointerleave",leave);
    function schedule(){if(!frame&&visible&&!disposed)frame=requestAnimationFrame(tick);}
    function tick(now:number){
      frame=0;if(disposed||!visible)return;
      if(pause.current||preference.matches){pos.set(home);vel.fill(0);yaw=.13;pitch=-.09;render(0);lastFrame=0;return;}
      if(lastFrame&&now-lastFrame<30){schedule();return;}
      const dt=Math.min(.05,lastFrame?(now-lastFrame)/1000:1/30);lastFrame=now;
      const damping=Math.exp(-7.3*dt),active=inside&&now-lastMove<240;
      for(let i=0;i<pos.length;i+=3){
        let ax=(home[i]-pos[i])*30,ay=(home[i+1]-pos[i+1])*30,az=(home[i+2]-pos[i+2])*30;
        if(active){
          const dx=pos[i]-pointerX,dy=pos[i+1]-pointerY,ds=dx*dx+dy*dy;
          if(ds<.46){const k=(1-ds/.46)*(1-ds/.46)*Math.max(0,1-(now-lastMove)/240),iv=1/Math.sqrt(ds+.024);
            ax+=(dx*10*iv-dy*5*iv+pointerDX*5)*k;ay+=(dy*10*iv+dx*5*iv+pointerDY*5)*k;az+=(3.1+2*(.4-pos[i+2]))*k;
          }
        }
        vel[i]=(vel[i]+ax*dt)*damping;vel[i+1]=(vel[i+1]+ay*dt)*damping;vel[i+2]=(vel[i+2]+az*dt)*damping;
        pos[i]+=vel[i]*dt;pos[i+1]+=vel[i+1]*dt;pos[i+2]+=vel[i+2]*dt;
      }
      yaw+=(targetYaw+.064*Math.sin(now*.00048)-yaw)*.08;pitch+=(targetPitch-pitch)*.08;render(now);schedule();
    }
    const ro=new ResizeObserver(resize);ro.observe(el);
    const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;lastFrame=0;if(visible)schedule();else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:"40px"});io.observe(el);
    preference.addEventListener("change",schedule);wake.current=schedule;resize();ready.current();
    return()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();preference.removeEventListener("change",schedule);owner.removeEventListener("pointermove",move as EventListener);owner.removeEventListener("pointerleave",leave);canvas.remove();};
  },[]);
  return <div ref={host} className="neural-field-canvas" aria-hidden="true"/>;
}
