import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const sections = [
  {
    n: "01",
    label: "Who we are",
    title: "A research-driven applied AI company.",
    body: "VizionMinds Technology Group operates across the United Kingdom, United States, and Pan-African markets. The group works through two registered entities — Vizionminds LTD (United Kingdom) and Vision Labs LTD (Nigeria) — combining global engineering standards with regional depth.",
  },
  {
    n: "02",
    label: "What we do",
    title: "Consulting, capability-building, and exploratory R&D.",
    body: "Our advisory practice supports clients with technology strategy, agentic AI implementation, and system architecture. In parallel, our research teams develop prototypes and early-stage concepts that inform future in-house platforms.",
  },
  {
    n: "03",
    label: "How we work",
    title: "Long-horizon, governance-first, evidence-led.",
    body: "We balance ambition with responsible growth. Engagements are scoped to outcomes, documented for review, and aligned with the expectations of enterprise clients, partners, and regulators in every region we operate in.",
  },
];

const tracks = [
  {
    code: "RT-01",
    name: "AgriSpace",
    focus: "Intelligent Agriculture",
    note: "Crop planning, resource optimisation, and supply-chain visibility for UK, US, and Pan-African producers. Early-stage prototypes.",
  },
  {
    code: "RT-02",
    name: "Medical",
    focus: "Healthcare Intelligence",
    note: "Clinical workflow support and health-system optimisation. Designed to augment clinicians, not replace them. Regulatory alignment first.",
  },
  {
    code: "RT-03",
    name: "Finance",
    focus: "Intelligent Financial Systems",
    note: "Compliance automation, risk-aware decisioning, and operational intelligence inside strict governance frameworks. Exploratory R&D.",
  },
];

const practice = [
  {
    title: "Strategic Technology Consulting",
    items: ["AI strategy & roadmapping", "System architecture design", "Digital transformation advisory", "Technology due diligence"],
  },
  {
    title: "Technical Training & Development",
    items: ["AI & machine learning fundamentals", "Modern software engineering", "Data engineering & analytics", "Responsible AI practices"],
  },
];

const values = [
  { k: "Research-driven", v: "Grounded in rigorous R&D and continuous learning." },
  { k: "Human-centred", v: "Systems that augment, not replace, human capability." },
  { k: "Responsible AI", v: "Ethical, secure, and aligned with governance frameworks." },
  { k: "Future-focused", v: "Building the foundations for long-term impact." },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About | VizionMinds Technology Group</title>
        <meta name="description" content="Research-driven applied AI company operating across the UK, US, and Pan-African markets through Vizionminds LTD and Vision Labs LTD." />
        <link rel="canonical" href="https://www.viziontechnology.com/about" />
        <meta property="og:title" content="About | VizionMinds Technology Group" />
        <meta property="og:description" content="Research-driven applied AI company operating across the UK, US, and Pan-African markets." />
        <meta property="og:url" content="https://www.viziontechnology.com/about" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navigation />

        {/* HERO — editorial type, restrained */}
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
                  About — VizionMinds Technology Group
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
                  Building intelligent systems with
                  <span className="block text-primary"> the patience of a research lab.</span>
                </h1>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-4 lg:pl-6 border-l border-border/60"
              >
                <p className="text-base text-muted-foreground leading-relaxed">
                  An early-stage applied AI group operating through Vizionminds LTD (UK) and Vision Labs LTD (Nigeria), serving clients across the UK, US, and Pan-African markets.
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

        {/* RESEARCH TRACKS — index list */}
        <section className="border-t border-border/40 bg-muted/10">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="flex items-end justify-between gap-6 mb-12 max-w-6xl mx-auto">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                  Section 04 — Research Tracks
                </p>
                <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight max-w-2xl">
                  Prototypes, not products.
                </h2>
              </div>
              <p className="hidden md:block text-sm text-muted-foreground max-w-xs">
                Each track is exploratory R&D. Outputs inform future platforms and consulting practice.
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
              Section 05 — Practice
            </p>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight mb-12 max-w-3xl">
              Advisory and capability-building, delivered to enterprise standards.
            </h2>
            <div className="grid md:grid-cols-2 gap-px bg-border/50 border border-border/50">
              {practice.map((p) => (
                <div key={p.title} className="bg-background p-8 lg:p-10">
                  <h3 className="font-display text-xl lg:text-2xl font-medium mb-6">{p.title}</h3>
                  <ul className="space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-baseline gap-3 text-sm text-muted-foreground">
                        <span className="font-mono text-[10px] text-primary">—</span>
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
                Section 06 — Operating Values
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
                Section 07 — Corporate Information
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
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border text-sm font-medium hover:bg-foreground/5 transition-colors"
                >
                  Explore research tracks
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
