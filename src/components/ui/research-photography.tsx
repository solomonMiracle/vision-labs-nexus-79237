import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import "./research-photography.css";

const photos = [
  { src: "/research-photos/renewable-lab-detail.webp", title: "Renewable energy laboratory", description: "Photovoltaic panels, instrumentation and engineering workstations.", alt: "Solar panels and engineering test instruments in a laboratory", color: "teal", width:1536,height:691 },
  { src: "/research-photos/printer-assembly.webp", title: "Hands-on fabrication", description: "Working with additive manufacturing equipment.", alt: "Workshop participants working together around a 3D printer", color:"blue",width:1152,height:1536 },
  { src: "/research-photos/fabrication-workshop.webp", title: "Engineering knowledge exchange", description: "Demonstrations of fabrication and prototyping equipment.", alt: "People gathered beside 3D printing equipment in a workshop", color:"amber",width:1536,height:1152 },
  { src: "/research-photos/equipment-demo.webp", title: "Equipment demonstration", description: "A practical demonstration in a laboratory setting, 29 July 2026.", alt: "A person demonstrating a handheld instrument in a laboratory on 29 July 2026",color:"blue",width:1155,height:1536 },
  { src: "/research-photos/renewable-lab.webp", title: "Laboratory overview", description: "A wider view of the renewable-energy research environment.", alt: "Wide view of a renewable energy laboratory with photovoltaic panels and computer workstations",color:"teal",width:1536,height:691 },
] as const;

export function ResearchPhotography({ compact = false }: { compact?: boolean }) {
  const [shown, setShown] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (shown !== null && !dialog.current?.open) {
      lastFocused.current = document.activeElement as HTMLElement;
      dialog.current?.showModal();
    } else if (shown === null && dialog.current?.open) {
      dialog.current?.close();
    }
  }, [shown]);
  const move = (direction:number) => setShown(value => value===null ? null : (value+direction+photos.length)%photos.length);
  const photo = shown === null ? null : photos[shown];
  const visible = compact ? [photos[1], photos[2], photos[3]] : photos.slice(0,4);
  return (
    <div className="research-photography container mx-auto px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="research-photo-header">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.25em] text-[#79d7d1] mb-5">{compact ? "Practical learning" : "Laboratory & workshop photography"}</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">{compact ? "Learn by" : "Engineering"} <span className="block text-primary">{compact ? "building." : "in practice."}</span></h2>
          </div>
          <p className="text-foreground/75 leading-relaxed max-w-lg">{compact ? "We are developing practical workshops in digital twins, electronics, software and engineering, connecting technical knowledge with hands-on experimentation." : "Laboratory visits and practical demonstrations bring engineering ideas into context, from renewable-energy instrumentation to additive manufacturing and knowledge exchange."}</p>
        </div>
        <div className={`research-photo-grid ${compact ? "research-photo-grid-compact" : ""}`}>
          {visible.map((item) => {
            const index=photos.indexOf(item);
            return <figure key={item.src} className={`research-photo-card research-photo-${item.color} ${index===0?"research-photo-feature":""}`}>
              <button type="button" className="research-photo-opening" aria-label={`View photograph: ${item.title}`} onClick={()=>setShown(index)}>
                <img src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async" />
                <span className="research-photo-expand"><Maximize2 size={17}/></span>
              </button>
              <figcaption>
                <p className="research-photo-title">{item.title}</p>
                <p className="research-photo-description">{item.description}</p>
              </figcaption>
            </figure>;
          })}
        </div>
        {!compact && <div className="research-photo-actions">
          <button type="button" className="text-sm text-[#79d7d1] hover:text-white" onClick={()=>setShown(4)}>View laboratory overview <Maximize2 size={14}/></button>
          <Link to="/services#training" className="text-sm text-foreground/80 hover:text-primary">Explore workshops and training <ArrowUpRight size={17}/></Link>
        </div>}
        {compact && <Link to="/contact?workshop=1" className="inline-flex items-center gap-3 mt-7 px-6 py-4 bg-primary text-primary-foreground text-xs uppercase tracking-widest hover:bg-primary/90">Enquire about training <ArrowUpRight size={17}/></Link>}
      </div>
      <dialog ref={dialog} className="research-photo-dialog" aria-label="Laboratory photograph viewer" onCancel={()=>setShown(null)} onClose={()=>{setShown(null);lastFocused.current?.focus();}} onKeyDown={event=>{if(event.key==="ArrowLeft"){event.preventDefault();move(-1);}if(event.key==="ArrowRight"){event.preventDefault();move(1);}}} onClick={event=>{if(event.target===dialog.current)setShown(null);}}>
        {photo && <div className="research-photo-dialog-inner">
          <button type="button" autoFocus className="research-photo-close" aria-label="Close photograph" onClick={()=>setShown(null)}><X size={22}/></button>
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
          <div className="research-photo-dialog-footer">
            <button aria-label="Previous photograph" type="button" onClick={()=>move(-1)}><ChevronLeft size={25}/></button>
            <div><h3 className="font-display text-lg font-semibold">{photo.title}</h3><p className="text-sm text-foreground/70">{photo.description}</p><p className="mt-2 text-xs text-foreground/55">{shown!+1} of {photos.length}</p></div>
            <button aria-label="Next photograph" type="button" onClick={()=>move(1)}><ChevronRight size={25}/></button>
          </div>
        </div>}
      </dialog>
    </div>
  );
}
