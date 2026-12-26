import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export type SystemKind = "drone" | "chip" | "agents" | "energy" | "satellite";
export type SystemFrame = { index: number; local: number; open: number; reduced: boolean };
type Part = {node: THREE.Group; home: THREE.Vector3; delta: THREE.Vector3; tilt: number};
type Model = { group: THREE.Group; parts: Part[]; spinners: {node:THREE.Object3D; axis:"x"|"y"|"z";speed:number}[]; size:number; height:number };
const V=(x:number,y:number,z:number)=>new THREE.Vector3(x,y,z);
const smooth=(a:number,b:number,x:number)=>{const t=THREE.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
export function SystemModelCanvas({ kinds, frame, onReady, onUnavailable }: {kinds:SystemKind[];frame:MutableRefObject<SystemFrame>;onReady:()=>void;onUnavailable:()=>void}) {
 const mount=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const host=mount.current;if(!host)return;
  let renderer:THREE.WebGLRenderer;
  try {renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});}
  catch{onUnavailable();return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.35));
  renderer.setClearColor(0,0);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;
  host.appendChild(renderer.domElement);renderer.domElement.setAttribute("aria-hidden","true");
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.1,100);
  const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pmrem.fromScene(room,.06);
  scene.environment=env.texture;room.dispose();pmrem.dispose();
  const light=(c:number,p:number,x:number,y:number,z:number)=>{const l=new THREE.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l);};
  light(0xe4f0ff,3.8,-5,9,7);light(0x1e88ff,4.0,6,2,-5);light(0xe6f4ff,1.9,5,4,8);scene.add(new THREE.HemisphereLight(0xbcd9ff,0x101721,1.45));
  const met=(color:number,metalness=.7,roughness=.28,emissive=0,emissiveIntensity=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity});
  const silver=met(0xadbccf,.9,.23),white=met(0xdce9ef,.5,.25),dark=met(0x222b37,.85,.25),carbon=met(0x101820,.4,.5),blue=met(0x1374c3,.58,.25,0x0065c9,.35),glow=met(0x4abaff,.38,.27,0x118dff,2.1),gold=met(0xbba16c,.9,.25),board=met(0x123e4b,.45,.34),solar=met(0x123b87,.64,.2,0x072751,.35),glass=met(0x183f63,.9,.13);
  const mats=[silver,white,dark,carbon,blue,glow,gold,board,solar,glass];
  const models:Model[]=[];
  function makeModel(size:number,height=0):Model {const group=new THREE.Group();scene.add(group);const m={group,parts:[],spinners:[],size,height};models.push(m);return m;}
  function part(m:Model,home:THREE.Vector3,delta:THREE.Vector3,tilt=0){const node=new THREE.Group();node.position.copy(home);m.group.add(node);m.parts.push({node,home,delta,tilt});return node;}
  function mesh(p:THREE.Object3D,g:THREE.BufferGeometry,mat:THREE.Material,x=0,y=0,z=0){const o=new THREE.Mesh(g,mat);p.add(o);o.position.set(x,y,z);return o;}
  function box(p:THREE.Object3D,w:number,h:number,d:number,mat:THREE.Material,x=0,y=0,z=0,bevel=.035){return mesh(p,new RoundedBoxGeometry(w,h,d,2,Math.min(bevel,w*.2,h*.2,d*.2)),mat,x,y,z);}
  function cyl(p:THREE.Object3D,r1:number,r2:number,h:number,mat:THREE.Material,x=0,y=0,z=0,s=32){return mesh(p,new THREE.CylinderGeometry(r1,r2,h,s),mat,x,y,z);}
  function ring(p:THREE.Object3D,r:number,t:number,mat:THREE.Material,x=0,y=0,z=0){const m=mesh(p,new THREE.TorusGeometry(r,t,8,48),mat,x,y,z);m.rotation.x=Math.PI/2;return m;}
  function wire(p:THREE.Object3D,a:THREE.Vector3,b:THREE.Vector3,r:number,mat:THREE.Material){const v=b.clone().sub(a);const m=cyl(p,r,r,v.length(),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return m;}
  function pcb(p:THREE.Object3D,w:number,d:number){box(p,w,.09,d,board);box(p,w*.38,.12,d*.34,carbon,0,.1,0);box(p,w*.30,.024,d*.25,silver,0,.17,0);for(let i=0;i<8;i++){const x=(-.44+i*.125)*w;box(p,.055,.04,d*.28,gold,x,.073,d*.31);box(p,.055,.04,d*.28,gold,x,.073,-d*.31);}for(const x of [-.35,.35])for(const z of [-.32,.32]){box(p,.19,.09,.19,dark,x*w,.1,z*d);box(p,.12,.02,.12,gold,x*w,.155,z*d);}box(p,w*.84,.025,.026,glow,0,.064,-d*.46);}
  function solarPanel(p:THREE.Object3D,w:number,d:number,columns=4,rows=3){box(p,w,.105,d,silver);for(let i=0;i<columns;i++)for(let j=0;j<rows;j++){const cw=w/columns,cd=d/rows;box(p,cw*.94,.032,cd*.93,solar,(i-(columns-1)/2)*cw,.069,(j-(rows-1)/2)*cd,.007);box(p,.012,.007,cd*.89,gold,(i-(columns-1)/2)*cw,.091,(j-(rows-1)/2)*cd,.001);}}
  function drone(){
    const m=makeModel(13.6,.02);
    const floor=part(m,V(0,-.17,0),V(0,-.82,0));box(floor,1.62,.26,2.18,dark,0,0,0,.15);box(floor,1.26,.1,1.88,silver,0,-.13,0,.045);
    const circuit=part(m,V(0,.06,0),V(0,1.16,0));pcb(circuit,1.16,1.68);
    const battery=part(m,V(0,.27,-.28),V(0,1.84,-.3));box(battery,1.07,.27,1.08,silver);box(battery,1.05,.08,.96,carbon,0,.15,0);box(battery,.22,.025,.21,glow,.34,.2,-.20);
    const shell=part(m,V(0,.55,0),V(0,2.44,0),.12);box(shell,1.7,.32,2.24,white,0,0,0,.15);box(shell,.94,.06,1.45,carbon,0,.16,.03,.06);box(shell,.55,.035,.035,glow,0,.201,.64);
    const camera=part(m,V(0,-.57,.82),V(0,-1.15,.88),.17);box(camera,.6,.35,.47,dark);const lens=cyl(camera,.16,.16,.12,glass,0,0,.28);lens.rotation.x=Math.PI/2;const lr=ring(camera,.19,.025,silver,0,0,.33);lr.rotation.x=0;box(camera,.4,.2,.26,silver,0,.2,-.03);
    for(const sx of [-1,1])for(const sz of [-1,1]){
      const arm=part(m,V(sx*1.24,-.02,sz*.93),V(sx*1.0,-.16,sz*.64),sx*.08);const a=V(-sx*.67,0,-sz*.46),b=V(sx*.63,0,sz*.67);wire(arm,a,b,.155,dark);wire(arm,a.clone().add(V(0,.12,0)),b.clone().add(V(0,.12,0)),.053,silver);box(arm,.29,.045,.36,glow,sx*.4,.16,sz*.45);
      const motor=part(m,V(sx*1.90,.08,sz*1.61),V(sx*1.38,.55,sz*.92));cyl(motor,.31,.3,.28,dark);ring(motor,.28,.036,silver,0,.14,0);cyl(motor,.20,.20,.12,blue,0,.19,0);for(let i=0;i<8;i++){const a=i*Math.PI/4;box(motor,.055,.11,.08,gold,Math.cos(a)*.268,0,Math.sin(a)*.268);}
      const rotor=part(m,V(sx*1.90,.39,sz*1.61),V(sx*1.65,1.21,sz*1.05));cyl(rotor,.16,.16,.16,silver);const prop=new THREE.Group();rotor.add(prop);for(let i=0;i<2;i++){const blade=box(prop,1.04,.045,.19,carbon,i?-.55:.55,.07,i?-.07:.07,.02);blade.rotation.y=i?.16:.16;box(prop,.12,.045,.18,blue,i?-1.03:1.03,.07,i?-.14:.14,.016);}m.spinners.push({node:prop,axis:"y",speed:2.4*sx*sz});
    }
    return m;
  }
  function chip(){
    const m=makeModel(11.9,.05);
    const base=part(m,V(0,-.75,0),V(0,-1.45,0));box(base,3.55,.29,3.55,dark);box(base,3.35,.045,3.35,silver,0,.17,0);for(let i=0;i<12;i++)for(const side of [-1,1]){box(base,.12,.08,.27,gold,(i-5.5)*.25,.04,side*1.86);box(base,.27,.08,.12,gold,side*1.86,.04,(i-5.5)*.25);}
    const main=part(m,V(0,-.36,0),V(0,-.52,0));pcb(main,3.15,3.15);
    const die=part(m,V(0,-.04,0),V(0,.4,0));box(die,1.74,.22,1.74,blue);for(let i=0;i<7;i++)for(let j=0;j<7;j++)box(die,.205,.048,.205,(i+j)%3===0?glow:glass,(i-3)*.233,.135,(j-3)*.233,.01);
    const spreader=part(m,V(0,.26,0),V(0,1.44,0));box(spreader,2.5,.28,2.5,silver);box(spreader,2.15,.045,2.15,dark,0,.17,0);box(spreader,.72,.035,.72,blue,0,.2,0);
    const sink=part(m,V(0,.64,0),V(0,2.34,0),.12);box(sink,3.0,.22,3.0,carbon);for(let i=0;i<12;i++)box(sink,.14,.42,2.7,silver,(i-5.5)*.234,.23,0);
    return m;
  }
  function agents(){
    const m=makeModel(12.8,.05);
    const hub=part(m,V(0,0,0),V(0,.15,0));mesh(hub,new THREE.IcosahedronGeometry(.83,1),glass);mesh(hub,new THREE.IcosahedronGeometry(.59,1),glow);for(let i=0;i<3;i++){const r=ring(hub,1.12+i*.11,.025,i===1?silver:glow);r.rotation.set(i*Math.PI/3,0,i*Math.PI/3);m.spinners.push({node:r,axis:"z",speed:.2+i*.13});}
    for(let i=0;i<8;i++){const a=i*Math.PI/4,p=V(Math.cos(a)*2.1,(i%2?.54:-.54),Math.sin(a)*2.1);const node=part(m,p,p.clone().multiplyScalar(.38),i%2?.2:-.2);mesh(node,new THREE.OctahedronGeometry(.35,0),glass);mesh(node,new THREE.OctahedronGeometry(.255,0),glow);ring(node,.48,.025,silver);wire(node,V(0,0,0),p.clone().multiplyScalar(-.65),.022,blue);}
    return m;
  }
  function energy(){
    const m=makeModel(15.6,.18);
    const deck=part(m,V(0,-1.9,0),V(0,-.55,0));box(deck,7,.13,4.8,dark);box(deck,6.85,.03,4.65,carbon,0,.086,0);for(let i=0;i<8;i++)box(deck,.025,.013,4.4,blue,-3.15+i*.9,.115,0,.002);
    const tower=part(m,V(-1.9,-.35,-.65),V(-1.0,0,-.32));cyl(tower,.13,.26,2.92,white);cyl(tower,.49,.5,.22,silver,0,-1.45,0);
    const nacelle=part(m,V(-1.9,1.32,-.65),V(-1.7,.72,-.3),-.1);box(nacelle,.60,.48,1.08,white,0,0,0,.17);box(nacelle,.38,.3,.26,dark,0,0,.53);
    const rotor=part(m,V(-1.9,1.30,.03),V(-1.25,1.05,1.0));const rotorGroup=new THREE.Group();rotor.add(rotorGroup);const axle=cyl(rotorGroup,.23,.23,.32,silver);axle.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const blade=new THREE.Group();blade.rotation.z=i*Math.PI*2/3;rotorGroup.add(blade);const b=box(blade,.15,1.34,.075,white,0,.87,0,.06);b.rotation.z=-.09;box(blade,.11,.28,.08,blue,.11,1.4,0,.02);}m.spinners.push({node:rotorGroup,axis:"z",speed:.65});
    const stand=part(m,V(1.05,-1.42,.58),V(1.03,-.36,.5));for(const x of [-.78,.78]){wire(stand,V(x,-.35,-.62),V(x,.32,-.42),.07,silver);wire(stand,V(x,-.35,.62),V(x,.03,.52),.07,silver);}
    for(let i=0;i<2;i++){const p=part(m,V(1.05+(i-.5)*1.44,-.98,.59),V(1.0+(i-.5)*.85,.95+i*.36,.6),.14);p.rotation.x=.30;solarPanel(p,1.4,2.18,4,5);}
    const store=part(m,V(2.26,-1.32,-1.1),V(1.0,.34,-.88));box(store,1.3,1.03,1.1,white,0,0,0,.1);box(store,.87,.68,.04,dark,0,0,.56);for(let i=0;i<3;i++)box(store,.54,.08,.055,glow,0,.19-i*.16,.60);box(store,.14,.05,.13,blue,.45,.54,0);
    return m;
  }
  function satellite(){
    const m=makeModel(15.4,.15);
    const core=part(m,V(0,0,0),V(0,0,0));box(core,1.7,1.55,1.66,gold,.0,.0,0,.10);box(core,1.43,1.28,1.7,dark,0,0,0,.05);
    for(let i=0;i<4;i++){const a=i*Math.PI/2;const p=part(m,V(Math.sin(a)*.94,0,Math.cos(a)*.94),V(Math.sin(a)*1.1,0,Math.cos(a)*1.1));p.rotation.y=a;box(p,1.75,1.52,.11,silver,0,0,0,.04);for(let j=0;j<6;j++)box(p,.035,1.34,.04,dark,(j-2.5)*.24,0,.08);box(p,.43,.46,.095,blue,0,.02,.12);}
    const electronics=part(m,V(0,.81,0),V(0,1.12,0));pcb(electronics,1.37,1.40);box(electronics,1.53,.1,1.54,silver,0,-.12,0);
    const antenna=part(m,V(0,1.0,0),V(0,1.96,0));cyl(antenna,.13,.15,.4,silver,0,.16,0);const points=[];for(let i=0;i<=25;i++){const r=i/25*.86;points.push(new THREE.Vector2(r,r*r*.44));}const dish=mesh(antenna,new THREE.LatheGeometry(points,48),new THREE.MeshStandardMaterial({color:0xc2d1e8,metalness:.8,roughness:.24,side:THREE.DoubleSide}),0,.40,0);dish.rotation.z=.14;ring(antenna,.86,.025,silver,0,.74,0);cyl(antenna,.064,.064,.61,gold,0,.71,0);mesh(antenna,new THREE.SphereGeometry(.11,20,12),glow,0,1.04,0);
    for(const s of [-1,1]){const hinge=part(m,V(s*1.1,0,0),V(s*.67,0,0));box(hinge,.45,.17,.22,silver);for(let i=0;i<2;i++){const p=part(m,V(s*(1.9+i*1.44),0,0),V(s*(1.14+i*.65),.55+i*.24,0),s*.13);solarPanel(p,1.39,1.91,4,6);box(p,.10,.12,1.92,blue,-s*.67,0,0);}}
    const lens=part(m,V(0,-.95,.36),V(0,-1.1,.56));cyl(lens,.45,.49,.43,dark);cyl(lens,.34,.34,.06,glass,0,-.225,0);ring(lens,.38,.032,silver,0,-.255,0);
    return m;
  }
  const makers={drone,chip,agents,energy,satellite};kinds.forEach(k=>makers[k]());
  const grid=new THREE.GridHelper(25,34,0x1b4c83,0x13263c);grid.position.y=-3.0;(grid.material as THREE.Material).transparent=true;(grid.material as THREE.Material).opacity=.28;scene.add(grid);
  let width=1,height=1,visible=true,raf=0,disposed=false,last=0;
  const resize=()=>{width=Math.max(host.clientWidth,1);height=Math.max(host.clientHeight,1);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();};
  const ro=new ResizeObserver(resize);ro.observe(host);resize();
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;},{rootMargin:"80px"});io.observe(host);
  const clock=performance.now();let signaled=false;
  function draw(now:number){
    if(disposed)return;raf=requestAnimationFrame(draw);if(!visible||now-last<32)return;last=now;
    const f=frame.current,i=Math.min(models.length-1,Math.max(0,f.index)),m=models[i],t=(now-clock)/1000,local=f.local,open=f.open;
    models.forEach((v,j)=>v.group.visible=j===i);
    for(const p of m.parts){p.node.position.copy(p.home).addScaledVector(p.delta,open);p.node.rotation.z=p.tilt*open;}
    for(const s of m.spinners)s.node.rotation[s.axis]=f.reduced?0:t*s.speed*(open>.58?.18:1);
    // Geometry is positioned directly from scroll, therefore reverses immediately.
    const blend=f.reduced?1:Math.min(1,.86+smooth(0,.13,local)*.14);
    m.group.scale.setScalar(blend);m.group.rotation.y=(i===3?-.40:-.28)+local*1.35+(f.reduced?0:Math.sin(t*.38)*.06);m.group.position.y=m.height;
    const dist=m.size+(open*1.2)+(camera.aspect<1?m.size*(1/camera.aspect-1)*.92:0);
    camera.position.set(dist*.58,dist*.43,dist*.72);camera.lookAt(0,.25,0);grid.position.y=i===3?-2.02:-2.75;
    renderer.render(scene,camera);if(!signaled){signaled=true;onReady();}
  }
  raf=requestAnimationFrame(draw);
  const lost=(e:Event)=>{e.preventDefault();disposed=true;cancelAnimationFrame(raf);onUnavailable();};renderer.domElement.addEventListener("webglcontextlost",lost);
  return()=>{disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();renderer.domElement.removeEventListener("webglcontextlost",lost);const geometry=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.LineSegments){geometry.add(o.geometry);const a=Array.isArray(o.material)?o.material:[o.material];a.forEach(mat=>materials.add(mat));}});geometry.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());mats.forEach(m=>m.dispose());env.dispose();renderer.dispose();renderer.domElement.remove();};
 },[kinds,frame,onReady,onUnavailable]);
 return <div ref={mount} className="system-model-canvas" aria-hidden="true"/>;
}
