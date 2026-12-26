import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const TAU = Math.PI * 2;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t*t*(3-2*t); };

// A deliberately original, fictional engineering concept. The separate mechanical
// layers are real meshes, so every part responds reversibly to scroll position.
export function EngineeringCore({ progress, reduced, onUnavailable }: { progress: MutableRefObject<number>; reduced: boolean; onUnavailable:()=>void }) {
  const mount = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    if (!mount.current) return;
    const host = mount.current;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' }); }
    catch { setUnavailable(true); onUnavailable(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden','true');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0,0,13.5);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.05);
    scene.environment = env.texture;
    room.dispose(); pmrem.dispose();
    const key = new THREE.DirectionalLight(0xe4f1ff, 3.8); key.position.set(-5, 7, 7); scene.add(key);
    const rim = new THREE.DirectionalLight(0x378aff, 4.5); rim.position.set(3, -2, -4); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xa5dbff, 1.2); fill.position.set(6, 4, 5); scene.add(fill);
    scene.add(new THREE.HemisphereLight(0xb9d8ff, 0x061122, 1.1));

    const metal = new THREE.MeshStandardMaterial({ color: 0x97a5b4, metalness: 0.97, roughness: 0.26, envMapIntensity: 1.5 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x28313d, metalness: 0.94, roughness: 0.36, envMapIntensity: 1.6 });
    const silver = new THREE.MeshStandardMaterial({ color: 0xc3d0dc, metalness: 0.98, roughness: 0.17, envMapIntensity: 1.65 });
    const graphite = new THREE.MeshStandardMaterial({ color: 0x10171e, metalness: 0.65, roughness: 0.5 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xb69b68, metalness: 0.93, roughness: 0.34 });
    const ceramic = new THREE.MeshStandardMaterial({ color: 0x0d1d31, metalness: 0.43, roughness: 0.35 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x0a78bd, metalness: 0.45, roughness: .22, emissive: 0x008cff, emissiveIntensity: 2 });
    const whiteBlue = new THREE.MeshStandardMaterial({ color: 0x9edbff, emissive: 0x218aff, emissiveIntensity: 1.8, metalness: .4, roughness: .22 });
    const root = new THREE.Group(); scene.add(root);
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, x=0,y=0,z=0) => { const o=new THREE.Mesh(g,m); o.position.set(x,y,z); parent.add(o); return o; };
    const ring = (parent: THREE.Object3D, r: number, t: number, z: number, material: THREE.Material, arc=TAU, start=0) => {
      const o=mesh(new THREE.TorusGeometry(r,t,10,Math.max(20,Math.ceil(96*arc/TAU)),arc),material,parent,0,0,z); o.rotation.z=start; return o;
    };
    // Machined annular housings with beveled edges, not flat outline circles.
    function collar(parent: THREE.Object3D, r1: number, r2: number, depth: number, mat: THREE.Material, z=0, arc=TAU, start=0) {
      const b=Math.min(.065,(r2-r1)*.28,depth*.28), h=depth/2;
      const profile = [[r1+b,-h],[r2-b,-h],[r2,-h+b],[r2,h-b],[r2-b,h],[r1+b,h],[r1,h-b],[r1,-h+b],[r1+b,-h]].map(([r,y])=>new THREE.Vector2(r,y));
      const g=new THREE.LatheGeometry(profile, Math.max(20,Math.ceil(128*arc/TAU)), start, arc);
      const o=mesh(g,mat,parent,0,0,z); o.rotation.x=Math.PI/2; return o;
    }
    function disc(parent: THREE.Object3D,r: number,h: number,z: number,m: THREE.Material,seg=96) {
      const o=mesh(new THREE.CylinderGeometry(r,r,h,seg),m,parent,0,0,z); o.rotation.x=Math.PI/2; return o;
    }
    const box = (parent: THREE.Object3D,w:number,h:number,d:number,m:THREE.Material,x=0,y=0,z=0) => mesh(new THREE.BoxGeometry(w,h,d),m,parent,x,y,z);
    const layer = (z:number) => { const g=new THREE.Group(); g.position.z=z; root.add(g); return g; };
    const rear=layer(-.73), board=layer(-.30), rotor=layer(.12), face=layer(.62);
    disc(rear,1.78,.25,0,darkMetal); collar(rear,1.76,2.04,.42,metal); collar(rear,1.98,2.08,.1,silver,.16);
    ring(rear,1.89,.022,.235,blue);
    // Fin stack and precision fasteners on the back chassis.
    for(let i=0;i<72;i++) { const a=i*TAU/72; const f=box(rear,.075,.36,.26,i%6===0?silver:darkMetal,Math.cos(a)*1.92,Math.sin(a)*1.92,.04); f.rotation.z=a-Math.PI/2; }
    // Layered circuit board and deliberately visible copper signal paths.
    disc(board,1.68,.12,0,ceramic); collar(board,1.62,1.79,.13,metal); ring(board,1.55,.015,.08,whiteBlue);
    for(let i=0;i<24;i++) {
      const a=i*TAU/24, g=new THREE.Group(); g.rotation.z=a; board.add(g);
      box(g,.29,.22,.075,graphite,1.31,0,.12); box(g,.18,.13,.08,i%3===0?silver:darkMetal,1.31,0,.16);
      for(let j=-2;j<=2;j++){ box(g,.17,.022,.018,gold,1.07,j*.044,.09); box(g,.13,.022,.018,gold,1.54,j*.044,.09); }
      box(g,.31,.018,.018,i%3===0?whiteBlue:gold,.86,0,.084);
      if(i%2===0) { box(g,.2,.16,.04,darkMetal,1.04,.17,.09); box(g,.028,.10,.018,blue,1.05,.17,.12); }
    }
    const chip=layer(.14); box(chip,1.24,1.24,.17,darkMetal,0,0,0); box(chip,1.08,1.08,.16,metal,0,0,.1); box(chip,.86,.86,.10,ceramic,0,0,.24); box(chip,.68,.68,.035,blue,0,0,.30); box(chip,.55,.55,.045,graphite,0,0,.33);
    for(let i=0;i<11;i++) { const u=-.5+i*.10; box(chip,.04,.20,.045,gold,u,.68,.07); box(chip,.04,.20,.045,gold,u,-.68,.07); box(chip,.2,.04,.045,gold,.68,u,.07); box(chip,.2,.04,.045,gold,-.68,u,.07); }
    for(let i=0;i<5;i++) { box(chip,.47,.019,.015,whiteBlue,0,(i-2)*.09,.36); }
    collar(rotor,1.02,1.25,.20,darkMetal); ring(rotor,1.14,.026,.13,blue); collar(rotor,1.32,1.43,.17,silver);
    for(let i=0;i<32;i++) { const a=i*TAU/32; const v=box(rotor,.11,.44,.16,i%4===0?silver:metal,Math.cos(a)*1.5,Math.sin(a)*1.5,0); v.rotation.z=a-.98; }
    collar(rotor,1.79,1.92,.18,darkMetal); ring(rotor,1.82,.022,.13,whiteBlue);
    collar(face,1.73,2.14,.36,metal); collar(face,1.66,1.76,.12,darkMetal,.17); ring(face,1.72,.024,.24,blue); ring(face,2.06,.013,.183,silver);
    for(let i=0;i<12;i++) { const a=i*TAU/12; const s=disc(face,.056,.028,.218,graphite,12); s.position.x=Math.cos(a)*1.95; s.position.y=Math.sin(a)*1.95; const b=box(face,.075,.012,.012,silver,s.position.x,s.position.y,.238); b.rotation.z=a; }
    // Four independent protective shell segments, each with machined fluting.
    const shells: THREE.Group[]=[];
    for(let i=0;i<4;i++) { const s=layer(.23); const a=i*TAU/4; s.rotation.z=a; shells.push(s); collar(s,2.14,2.34,.79,darkMetal,0,Math.PI/2-.09,.045); collar(s,2.16,2.34,.12,silver,.382,Math.PI/2-.09,.045); collar(s,2.16,2.34,.10,metal,-.382,Math.PI/2-.09,.045);
      for(let j=0;j<9;j++){ const f=.11+j*.15; const v=box(s,.13,.095,.50,metal,Math.sin(f)*2.32,Math.cos(f)*2.32,0); v.rotation.z=-f; }
      ring(s,2.19,.024,.45,blue,Math.PI/2-.18,.09);
    }
    // Fine photon-like signals traverse the inner ring on activation.
    const signals=new THREE.Group(); root.add(signals);
    for(let i=0;i<32;i++){ const a=i*TAU/32; const v=mesh(new THREE.SphereGeometry(.03,8,8),whiteBlue,signals,Math.cos(a)*1.56,Math.sin(a)*1.56,.37); v.scale.set(1,1,1); }
    const ambient=new THREE.PointLight(0x008cff, 1.7, 5, 2); ambient.position.set(0,0,1.5); root.add(ambient);
    const pointer = {x:0,y:0};
    function onPointer(e: PointerEvent) { if(e.pointerType==='touch') return; pointer.x=(e.clientX/window.innerWidth-.5)*2; pointer.y=(e.clientY/window.innerHeight-.5)*2; }
    function onLeave(){ pointer.x=0;pointer.y=0; }
    window.addEventListener('pointermove',onPointer,{passive:true}); document.addEventListener('pointerleave',onLeave);
    let width=1,height=1;
    const size=()=>{ width=host.clientWidth||1; height=host.clientHeight||1; renderer.setSize(width,height,false); camera.aspect=width/height; camera.updateProjectionMatrix(); };
    const ro=new ResizeObserver(size); ro.observe(host);size();
    let visible=true; const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;});io.observe(host);
    let frame=0, previous=0, t=0, p=0;
    function draw(now:number){
      frame=requestAnimationFrame(draw); if(!visible||document.hidden||now-previous<32)return;
      const delta=Math.min((now-previous)/1000,.05)||.016; previous=now; t+=delta;
      p+=( (reduced?0:progress.current)-p)*.20;
      // A single continuous timeline: hero -> exploded anatomy -> active assembly -> exit.
      const open=smooth(.10,.43,p)*(1-smooth(.58,.86,p));
      const activation=smooth(.53,.80,p); const departure=smooth(.87,1,p);
      const portrait=width/height<.83;
      const intro=1-smooth(.06,.26,p);
      const travel = portrait ? 0 : (intro*1.95 + (1-intro)*(1.75-3.55*activation));
      root.position.set(travel,portrait ? (intro*1.30 + (1-intro)*.58) : .18,0);
      root.rotation.set(-.22 + .36*open + (reduced?0:pointer.y*.08),-.58 - .40*open + .95*activation + (reduced?0:pointer.x*.10),.10+.44*p+(reduced?0:Math.sin(t*.32)*.035));
      const scale=(portrait ? 0.72 : 1.04)*(1 + activation*.13-departure*.16);
      root.scale.setScalar(scale);
      rear.position.z=-.73-1.35*open; board.position.z=-.30-.53*open; rotor.position.z=.12+.78*open; face.position.z=.62+1.65*open; chip.position.z=.14+.18*open;
      rotor.rotation.z=(reduced?0:t*.11)+p*2.3; chip.rotation.z=-.12*open; face.rotation.z=-.18*open;
      shells.forEach((s,i)=>{ const a=i*TAU/4; const spread=1.00*open; s.position.set(Math.sin(a+Math.PI/4)*spread, Math.cos(a+Math.PI/4)*spread, .23+.26*open); s.rotation.z=a+open*.08*(i%2===0?1:-1); });
      signals.rotation.z=(reduced?0:t*.32)+p*3; signals.visible=p>.22; blue.emissiveIntensity=1.8+activation*2.0; whiteBlue.emissiveIntensity=1.4+activation*2.2; ambient.intensity=1.6+activation*3;
      camera.position.z=portrait?16.8:13.3+open*1.0-departure*1.0;
      renderer.render(scene,camera);
    }
    frame=requestAnimationFrame(draw);
    const lost=(e:Event)=>{e.preventDefault();setUnavailable(true);onUnavailable();cancelAnimationFrame(frame);};renderer.domElement.addEventListener('webglcontextlost',lost);
    return ()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();window.removeEventListener('pointermove',onPointer);document.removeEventListener('pointerleave',onLeave);renderer.domElement.removeEventListener('webglcontextlost',lost);scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();}});[metal,darkMetal,silver,graphite,gold,ceramic,blue,whiteBlue].forEach(m=>m.dispose());env.dispose();renderer.dispose();renderer.domElement.remove();};
  }, [progress,reduced,onUnavailable]);
  return <div ref={mount} className="absolute inset-0 pointer-events-none" style={{opacity:unavailable?0:1}} aria-hidden="true" />;
}
