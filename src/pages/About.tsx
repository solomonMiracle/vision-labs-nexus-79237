import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const sections = [
  { n: "01", label: "Who we are", title: "Autonomous intelligence, grounded in engineering.", body: "VizionMinds Technology Group brings together Vizionminds LTD in the United Kingdom and Vision Labs LTD in Nigeria. We develop multi-agent AI for sensing and communication systems that need to detect faults, understand causes and coordinate a response." },
  { n: "02", label: "Our core", title: "Multi-agent causal reasoning.", body: "Our agents are designed to work out why a fault occurred, not only that it occurred. RF, radar and network engineering connect this decision layer to the physical systems it supports." },
  { n: "03", label: "How we work", title: "Research, prototype, pilot, product.", body: "We establish a technical baseline, test hardware and software together, and evaluate systems with partners. Human approval points, audit trails and clear agent boundaries are part of the design." },
];
const tracks = [
  { code: "TM-01", name: "Samuel Emeh", focus: "Chief Technology Officer", note: "Systems engineering and AI/ML pipelines" },
  { code: "TM-02", name: "Oluchi Imoh", focus: "Lead Product Manager", note: "Product strategy and delivery" },
  { code: "TM-03", name: "Victor Alomaja", focus: "Business Manager", note: "Partnerships, operations and finance" },
  { code: "TM-04", name: "Marvellous Agholor", focus: "Project Manager", note: "Programme planning and delivery" },
  { code: "TM-05", name: "Chidi Ogo", focus: "Data Science and AI", note: "Machine learning and analytics" },
  { code: "TM-06", name: "Fiyinfolu Eludire", focus: "Digital Twins Specialist", note: "Modelling and simulation" },
  { code: "TM-07", name: "Engr. Tochi Stan", focus: "RF and NDT Engineer", note: "Radar hardware and RF integration" },
  { code: "TM-08", name: "Fanuel Elias", focus: "RF and NDT Engineer", note: "Non-destructive testing and sensing" },
  { code: "TM-09", name: "Ruth Fort Don", focus: "Materials and RF Engineer", note: "Wearable technology design" },
  { code: "TM-10", name: "Oluwadara Ojo", focus: "Software and UI Developer", note: "Applications and interfaces" },
  { code: "TM-11", name: "Favour Amadi", focus: "Company Accountant", note: "Finance and grant compliance" },
];
const practice = [
  { title: "Miracle Agholor", items: ["Founder and CEO", "AI systems researcher and deep tech entrepreneur", "Founder of Vizionminds LTD in the UK and co-founder of Vision Labs LTD in Nigeria", "Research focus: responsible AI, agentic intelligence, sensing and connectivity"] },
  { title: "Engineering on one team", items: ["RF and radar engineering", "Materials science and embedded sensing", "Data science and multi-agent AI", "Digital twins, software and product delivery"] },
];
const values = [
  { k: "Evidence", v: "Test the method against the problem and make its limits explicit." },
  { k: "Oversight", v: "Human approval points and clear boundaries for agent action." },
  { k: "Accountability", v: "Decisions that can be checked, documented and reviewed." },
  { k: "Collaboration", v: "Bring research and engineering disciplines together." },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About | VizionMinds Technology Group</title>
        <meta name="description" content="Meet the AI, RF and network engineers behind VizionMinds Technology Group in the UK and Nigeria." />
        <link rel="canonical" href="https://www.viziontechnology.com/about" />
        <meta property="og:title" content="About | VizionMinds Technology Group" />
        <meta property="og:description" content="Meet the team developing autonomous intelligence for sensing and connectivity." />
        <meta property="og:url" content="https://www.viziontechnology.com/about" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navigation />

        {/* HERO · editorial type, restrained */}
        <section className="relative overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 z-0">
            <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-25">
              <source src="/about-bg-video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
          </div>

          <div className="container mx-auto px-6 lg:px-10 pt-32 pb-20 lg:pt-40 lg:pb-28 relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 items-end">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                  About · VizionMinds Technology Group
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
                  AI, RF and network engineers,
                  <span className="block text-primary"> on one team.</span>
                </h1>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-4 lg:pl-6 border-l border-border/60"
              >
                <p className="text-base text-muted-foreground leading-relaxed">
                  An early-stage deep tech group developing autonomous AI with RF, radar and network engineering through our UK and Nigerian entities.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* NUMBERED SECTIONS */}
        <section className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="space-y-16 lg:space-y-24 max-w-6xl mx-auto">
            {sections.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-sm text-primary">{s.n}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-2">{s.label}</p>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight tracking-tight mb-5">
                    {s.title}
                  </h2>
                  <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                    {s.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* RESEARCH TRACKS · index list */}
        <section className="border-t border-border/40 bg-muted/10">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="flex items-end justify-between gap-6 mb-12 max-w-6xl mx-auto">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                  Section 04 · Our team
                </p>
                <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight max-w-2xl">
                  Engineering across disciplines.
                </h2>
              </div>
              <p className="hidden md:block text-sm text-muted-foreground max-w-xs">
                AI, RF, materials, modelling and software expertise, supported by product, project and business management.
              </p>
            </div>

            <div className="max-w-6xl mx-auto divide-y divide-border/50 border-y border-border/50">
              {tracks.map((t, i) => (
                <motion.div
                  key={t.code}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="grid lg:grid-cols-12 gap-6 py-7 group hover:bg-foreground/[0.02] transition-colors px-2"
                >
                  <p className="lg:col-span-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{t.code}</p>
                  <h3 className="lg:col-span-3 font-display text-xl font-medium">{t.name}</h3>
                  <p className="lg:col-span-3 text-sm text-primary">{t.focus}</p>
                  <p className="lg:col-span-4 text-sm text-muted-foreground leading-relaxed">{t.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PRACTICE */}
        <section className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
              Section 05 · Leadership
            </p>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight mb-12 max-w-3xl">
              Research and delivery leadership.
            </h2>
            <div className="grid md:grid-cols-2 gap-px bg-border/50 border border-border/50">
              {practice.map((p) => (
                <div key={p.title} className="bg-background p-8 lg:p-10">
                  <h3 className="font-display text-xl lg:text-2xl font-medium mb-6">{p.title}</h3>
                  <ul className="space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-baseline gap-3 text-sm text-muted-foreground">
                        <span className="font-mono text-[10px] text-primary">·</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="border-t border-border/40">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-6xl mx-auto">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                Section 06 · Operating Values
              </p>
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight">
                  Four principles that hold the work together.
                </h2>
                <div className="space-y-6">
                  {values.map((v, i) => (
                    <div key={v.k} className="grid grid-cols-12 gap-4 pb-6 border-b border-border/40 last:border-0">
                      <span className="col-span-1 font-mono text-xs text-primary pt-1">0{i + 1}</span>
                      <h3 className="col-span-4 font-display text-lg font-medium">{v.k}</h3>
                      <p className="col-span-7 text-sm text-muted-foreground leading-relaxed">{v.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORPORATE INFO */}
        <section className="border-t border-border/40 bg-muted/10">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-24">
            <div className="max-w-6xl mx-auto">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-8">
                Section 07 · Corporate Information
              </p>
              <div className="grid md:grid-cols-3 gap-px bg-border/50 border border-border/50">
                <div className="bg-background p-8">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Registered Entity</p>
                  <p className="font-display text-lg font-medium">VIZIONMINDS LTD</p>
                  <p className="text-sm text-muted-foreground mt-1">England and Wales</p>
                </div>
                <div className="bg-background p-8">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Company Number</p>
                  <p className="font-display text-lg font-medium">16939575</p>
                  <p className="text-sm text-muted-foreground mt-1">Companies House (UK)</p>
                </div>
                <div className="bg-background p-8">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Registered Office</p>
                  <p className="font-display text-lg font-medium leading-snug">170 West Road</p>
                  <p className="text-sm text-muted-foreground mt-1">Westcliff-On-Sea, SS0 9DD, England</p>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Speak with the team
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border text-sm font-medium hover:bg-foreground/5 transition-colors"
                >
                  Explore our technology
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default About;
