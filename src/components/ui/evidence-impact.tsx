import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function EvidenceStory({ detail = false }: { detail?: boolean }) {
  return <div className="container mx-auto px-6 lg:px-10">
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[.25em] text-primary mb-5">Projects &amp; evidence</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.02]">Engineering <span className="block text-primary">with evidence.</span></h2>
        </div>
        <p className="lg:col-span-5 lg:pl-8 lg:border-l border-border/60 text-foreground/75 leading-relaxed">Our engineering work moves through research, software prototypes and physical validation. Each project distinguishes the work completed from the tests still ahead.</p>
      </div>
      <div className="grid lg:grid-cols-12 border border-border/60 bg-background gap-px">
        <div className="lg:col-span-5 relative min-h-[250px] overflow-hidden bg-[#0b1625]">
          <img src="/cinematic-twin.webp" alt="Concept illustration of an industrial digital twin and its monitoring interface" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover"/>
          <span className="absolute bottom-0 left-0 right-0 bg-[#080c12]/90 px-4 py-2 text-[10px] tracking-widest uppercase">Concept visualisation · not a prototype screenshot</span>
        </div>
        <div className="lg:col-span-7 p-6 md:p-9">
          <p className="text-xs uppercase tracking-widest font-mono text-primary mb-4">Digital Twin · In development</p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold mb-6">Connecting physical systems with digital intelligence.</h3>
          <dl className="grid sm:grid-cols-2 gap-6 text-sm">
            {[
              ["Research question", "How can sensor-driven models improve reliability, monitoring and engineering decisions?"],
              ["Our role", "VizionMinds R&D: digital twin platform architecture and prototype development."],
              ["Current status", "Prototype development and software validation; physical system validation is pending."],
              ["Next milestone", "Connect physical sensors, record telemetry and validate stale-data detection."],
            ].map(([label,value])=><div key={label} className="border-t border-border/50 pt-3"><dt className="text-primary text-xs font-mono uppercase tracking-wider mb-2">{label}</dt><dd className="text-foreground/75 leading-relaxed">{value}</dd></div>)}
          </dl>
          {!detail && <Link to="/platforms/digital-twin#evidence" className="inline-flex items-center gap-3 mt-8 px-6 py-4 bg-primary text-primary-foreground text-[11px] font-medium uppercase tracking-widest hover:bg-primary/90">Explore the project <ArrowRight size={17}/></Link>}
          {detail && <p className="mt-6 text-xs text-muted-foreground leading-relaxed">The existing engineering Sandbox is in development. Public access and measured physical test results will be added when ready.</p>}
        </div>
      </div>
      <div className="mt-6 border border-border/60 bg-background p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div><p className="text-[10px] font-mono uppercase tracking-widest text-primary mb-3">Proposed paid pilot workshop</p><h3 className="font-display text-xl md:text-2xl font-semibold mb-2">Build a Live Digital Twin</h3><p className="max-w-2xl text-sm text-foreground/70 leading-relaxed">For university enterprise teams, bootcamps and innovation hubs: connect a sensor, observe data, test stale readings and export a test log. Register interest in a future pilot.</p></div>
        <Link to="/contact?workshop=1" className="shrink-0 self-start md:self-center inline-flex items-center gap-3 border border-primary/60 px-6 py-4 text-xs uppercase tracking-widest hover:bg-primary/10">Enquire about a pilot <ArrowUpRight size={17}/></Link>
      </div>
    </div>
  </div>;
}

const impactCards = [
  {name:"Enterprise 360", tag:"Planned programme · University of Uyo", text:"Supporting the University of Uyo's proposed British Council programme, building on the existing ASTIC innovation centre. Four bootcamps, a venture challenge and an accelerator are planned.", targets:true, href:"https://chemistry.uniuyo.edu.ng/recent-news/british-council-to-visit-agrosolar-technopreneurship-and-innovation-centre-astic-project", link:"Explore ASTIC"},
  {name:"University of East London", tag:"Collaboration discussions", text:"Exploring opportunities around Terra Dock, the London Renewable Energy Lab and Maker Club, with a focus on renewable energy, prototyping and practical engineering."},
  {name:"VX International", tag:"Technology & enterprise convening", text:"A technology conference and business summit connecting innovators, founders, researchers and industry through knowledge exchange and collaboration.", href:"https://vxsummit.com", link:"Explore VX International"},
  {name:"ASSET VIZION Alliance", tag:"Research & innovation network", text:"A separate international research and innovation initiative connecting academic, technical and industry communities around trustworthy AI, next-generation networks and emerging engineering systems.", href:"https://vizionalliance.org", link:"Explore the Alliance"},
];

export function ImpactStories({ detail = false }: { detail?: boolean }) {
  return <div className="container mx-auto px-6 lg:px-10"><div className="max-w-6xl mx-auto">
    <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
      <div className="lg:col-span-7"><p className="font-mono text-[11px] tracking-[.25em] uppercase text-primary mb-5">Education, enterprise &amp; collaboration</p><h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">Innovation with <span className="block text-primary">real-world purpose.</span></h2></div>
      <p className="lg:col-span-5 lg:pl-8 lg:border-l border-border/60 text-foreground/75 leading-relaxed">Developing research talent, connecting innovation communities and creating pathways from engineering knowledge to enterprise.</p>
    </div>
    {!detail ? <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {[
        { label:"Research & engineering", note:"Laboratory visits and demonstrations", href:"/impact#research-photos" },
        { label:"Education & enterprise", note:"Enterprise 360 and talent development", href:"/impact#community" },
        { label:"Global engagement", note:"VX International", href:"/impact#vx-international" },
        { label:"Research collaboration", note:"ASSET VIZION Alliance", href:"/impact#asset-vizion-alliance" },
      ].map(item=><Link key={item.label} to={item.href} className="group bg-background border border-border/50 p-6 flex flex-col gap-4 hover:border-primary/60 transition-colors"><h3 className="font-display text-xl leading-snug group-hover:text-primary group-hover:underline underline-offset-4">{item.label}</h3><p className="text-sm text-foreground/70">{item.note}</p></Link>)}
    </div> : <div className="grid sm:grid-cols-2 gap-px border border-border/50 bg-border/40">
      {impactCards.map(card=><article id={card.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")} key={card.name} className="scroll-mt-24 bg-background p-6 md:p-8 flex flex-col items-start gap-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{card.tag}</p>
        <h3 className="font-display text-xl md:text-2xl font-medium">{card.name}</h3>
        <p className="text-sm text-foreground/75 leading-relaxed">{card.text}</p>
        {card.targets && <div className="grid grid-cols-2 gap-5 w-full pt-2"><div><p className="font-display text-xl text-primary">250</p><p className="text-xs text-muted-foreground">Students targeted</p></div><div><p className="font-display text-xl text-primary">30</p><p className="text-xs text-muted-foreground">Teams targeted</p></div><p className="col-span-2 text-[11px] text-muted-foreground">Planned targets, not outcomes achieved.</p></div>}
        {card.targets && <a href="#africa-innovation" className="inline-flex items-center gap-2 text-xs text-primary hover:text-foreground">Explore enterprise &amp; innovation in Africa <ArrowRight size={14}/></a>}
        {card.href && <a href={card.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 text-xs text-primary hover:text-foreground">{card.link} <ArrowUpRight size={14}/></a>}
      </article>)}
    </div>}
    {!detail && <Link to="/impact#community" className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-widest text-primary hover:text-foreground">Explore our impact <ArrowRight size={17}/></Link>}
  </div></div>;
}
