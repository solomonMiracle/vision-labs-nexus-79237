import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedCarousel } from "@/components/ui/logo-carousel";
import { ArrowRight, Brain, Lightbulb, Users, Target, Shield, Zap, FlaskConical, GraduationCap, BarChart3, Satellite, Boxes, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";


const Index = () => {
  return (
    <>
      <Helmet>
        <title>VizionMinds · Autonomous AI for Resilient Systems</title>
        <meta name="description" content="UK deep tech company building multi-agent AI that helps networks and sensing systems diagnose problems and recover on their own." />
        <link rel="canonical" href="https://www.viziontechnology.com/" />
        <meta property="og:title" content="VizionMinds · Autonomous AI for Resilient Systems" />
        <meta property="og:description" content="UK deep tech company building multi-agent AI that helps networks and sensing systems diagnose problems and recover on their own." />
        <meta property="og:url" content="https://www.viziontechnology.com/" />
      </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section — cinematic N.JEY-inspired */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-55"
          >
            <source src="/hero-main-video.mp4" type="video/mp4" />
          </video>
          {/* Cinematic gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background)/0.75)_100%)]" />
        </div>

        {/* Annotation labels — top right */}
        <div className="hidden lg:flex absolute top-32 right-20 z-20 items-center gap-3">
          <div className="h-px w-16 bg-primary/70" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-foreground/70 font-medium">
            Artificial Intelligence
          </span>
        </div>

        {/* Annotation labels — mid right */}
        <div className="hidden lg:flex absolute bottom-56 right-[28%] z-20 items-center gap-3">
          <div className="h-px w-12 bg-primary/70" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-foreground/70 font-medium">
            Agentic Systems
          </span>
        </div>

        {/* Vertical social rail */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 flex-col gap-7 text-[10px] tracking-[0.3em] uppercase text-foreground/75">
          {["Li", "Tw", "Gh", "Be"].map((s) => (
            <a key={s} href="#" className="hover:text-primary transition-colors">
              {s}
            </a>
          ))}
        </div>

        {/* Left tick marks */}
        <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 flex-col gap-2">
          <div className="w-5 h-px bg-primary" />
          <div className="w-2 h-px bg-foreground/40" />
          <div className="w-3 h-px bg-foreground/40" />
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 pt-28 pb-32">
          <div className="max-w-5xl">
            {/* Eyebrow */}
            <motion.div
              className="flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[11px] tracking-[0.45em] uppercase text-foreground/70 font-medium">
                VizionMinds Technology Group · Deep Tech R&D
              </span>
            </motion.div>

            {/* Massive cinematic headline with accent block on V */}
            <motion.h1
              className="font-display font-bold tracking-tight leading-[0.9] mb-10 text-6xl md:text-8xl lg:text-[8.5rem]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <span className="sr-only">VizionMinds: Autonomous intelligence for resilient sensing and connectivity</span>
              <span className="inline-flex items-baseline" aria-hidden="true">
                <span className="relative inline-block">
                  <span className="absolute inset-y-1 -left-2 -right-1 bg-primary" />
                  <span className="relative z-10 text-primary-foreground px-2">V</span>
                </span>
                <span className="text-foreground">IZION</span>
              </span>
              <br aria-hidden="true" />
              <span className="text-foreground/90" aria-hidden="true">MINDS</span>
            </motion.h1>

            {/* Subline with left rule */}
            <motion.div
              className="flex items-start gap-4 max-w-xl mb-14"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="w-px h-16 bg-primary mt-1 shrink-0" />
              <p className="text-sm md:text-base text-foreground/70 leading-relaxed font-light">
                Autonomous intelligence for resilient sensing and connectivity. Networks fail, sensors drift and infrastructure ages. We develop multi-agent AI to find the cause and coordinate recovery, combining it with RF, radar and network engineering.
              </p>
            </motion.div>

            {/* Squared CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap items-center gap-2"
            >
              <Link
                to="/platforms"
               className="group inline-flex items-center justify-center px-12 py-5 bg-primary text-primary-foreground hover:bg-primary/90 text-[11px] tracking-[0.4em] uppercase font-medium transition-all duration-300"
              >
                See our technology
                <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-10 py-5 text-foreground/60 hover:text-foreground text-[11px] tracking-[0.4em] uppercase font-medium transition-colors"
              >
                Partner with us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom info cards — TECHNOLOGY / INNOVATION */}
        <motion.div
          className="absolute bottom-0 right-0 z-10 hidden md:grid grid-cols-2 max-w-3xl w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {[
            {
              label: "Technology",
              text: "Multi-agent causal reasoning: agents that investigate faults, explain causes and coordinate a response.",
            },
            {
              label: "Innovation",
              text: "RF, radar and network engineering developed by teams in the United Kingdom and Nigeria.",
            },
          ].map((card) => (
            <div
              key={card.label}
              className="border-l border-t border-foreground/10 bg-background/50 backdrop-blur-md p-6 lg:p-8"
            >
              <h3 className="text-[11px] tracking-[0.4em] uppercase text-foreground font-semibold mb-3">
                {card.label}
              </h3>
              <p className="text-xs text-foreground/60 leading-relaxed font-light">
                {card.text}
              </p>
            </div>
          ))}
        </motion.div>
      </section>


      {/* What We Do — editorial */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-16">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-5">
                  Section — What we do
                </p>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                  AI and engineering,
                  <span className="block text-primary">one technical core.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pl-8 lg:border-l border-border/60">
                <p className="text-foreground/70 leading-relaxed">
                  Our core is multi-agent causal reasoning. Specialised agents investigate why a fault happened and coordinate what should happen next, with human oversight built in.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-px bg-border/50 border border-border/50">
              {[
                {
                  n: "01",
                  icon: FlaskConical,
                  title: "Autonomous AI",
                  description: "Agents that diagnose problems, plan responses and act within clear roles, tools and limits.",
                },
                {
                  n: "02",
                  icon: Brain,
                  title: "RF, radar and sensing",
                  description: "Through-material radar imaging, non-destructive testing and low-power sensing developed alongside AI signal analysis.",
                },
                {
                  n: "03",
                  icon: GraduationCap,
                  title: "Networks and digital twins",
                  description: "Research into resilient Open RAN and private 5G, supported by digital models that test decisions before physical intervention.",
                },
              ].map((s, i) => (
                <motion.div
                  key={s.n}
                  className="group bg-background p-8 lg:p-10 flex flex-col gap-6 min-h-[18rem] hover:bg-foreground/[0.02] transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-primary">{s.n}</span>
                    <s.icon className="w-6 h-6 text-foreground/60 group-hover:text-primary transition-colors" />
                  </div>
                  <div className="space-y-3 mt-auto">
                    <h3 className="font-display text-2xl font-medium tracking-tight">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section — group hub */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
              <div className="lg:col-span-7 space-y-5">
                <Badge variant="outline" className="border-primary/40 text-[11px] tracking-[0.4em] uppercase">
                  Platforms in Development
                </Badge>
                <h2 className="font-display text-4xl md:text-6xl font-bold leading-[0.95]">
                  From research
                  <br />
                  <span className="text-primary">to working technology.</span>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-foreground/70 leading-relaxed">
                  Our platforms apply autonomous intelligence to research, sensing and operational decisions. They remain in development. Delda is open for beta testing through our technology directory.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-px bg-border/40">
              {[
                {
                  icon: BarChart3,
                  name: "Analytical Intelligence",
                  tagline: "Agentic decision support",
                  desc: "Research into causal reasoning over operational data, with explainable decisions and auditable workflows.",
                  href: "/platforms/analytical-intelligence",
                },
                {
                  icon: Satellite,
                  name: "Space Intelligence",
                  tagline: "Geospatial & Earth observation",
                  desc: "Satellite-derived analytics, change detection, and location intelligence for institutional use.",
                  href: "/platforms/space-intelligence",
                },
                {
                  icon: Boxes,
                  name: "Digital Twin",
                  tagline: "Operational system mirrors",
                  desc: "Sensor-fed models of assets, materials and crops for simulation and decision support.",
                  href: "/platforms/digital-twin",
                },
              ].map((p) => (
                <Link
                  key={p.name}
                  to={p.href}
                  className="group bg-background p-8 md:p-10 hover:bg-background/60 transition-colors flex flex-col gap-6 min-h-[340px]"
                >
                  <div className="flex items-start justify-between">
                    <p.icon className="w-10 h-10 text-primary" />
                    <ArrowUpRight className="w-6 h-6 text-foreground/70 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                  <div className="space-y-3 flex-1">
                    <span className="inline-block text-[10px] tracking-[0.4em] uppercase text-primary/80 border border-primary/30 px-2 py-1">
                      In Development
                    </span>
                    <h3 className="font-display text-2xl font-bold leading-tight">{p.name}</h3>
                    <p className="text-xs text-foreground/75 italic">{p.tagline}</p>
                    <p className="text-sm text-foreground/70 leading-relaxed">{p.desc}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <Link
                to="/platforms"
                className="group inline-flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-foreground/70 hover:text-primary transition-colors"
              >
                Explore all platforms
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack — institutional ledger */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-5">
                  Section · Engineering methods
                </p>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                  Grounded in physics,
                  <span className="block text-primary">supported by software.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pl-8 lg:border-l border-border/60">
                <p className="text-foreground/70 leading-relaxed">
                  We combine signal processing, causal inference and modelling with the software tools needed to build, observe and evaluate multi-agent systems.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-border/50 border border-border/50">
              {[
                { name: "Causal inference", category: "Reasoning" },
                { name: "Radar processing", category: "Sensing" },
                { name: "AI reconstruction", category: "Imaging" },
                { name: "LangGraph", category: "Agents" },
                { name: "Python", category: "Research" },
                { name: "LangChain", category: "Retrieval" },
                { name: "O-RAN interfaces", category: "Networks" },
                { name: "Embedded systems", category: "Hardware" },
                { name: "Digital modelling", category: "Simulation" },
                { name: "Agent evaluation", category: "Assurance" },
              ].map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                  className="bg-background p-6 lg:p-7 flex flex-col gap-3 min-h-[7rem] hover:bg-foreground/[0.02] transition-colors"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {String(i + 1).padStart(2, "0")} — {t.category}
                  </p>
                  <p className="font-display text-lg font-medium tracking-tight mt-auto">{t.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities — what we work on */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                  CP — Capabilities
                </p>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.05]">
                  Our core technology and applied engineering.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Four core areas supported by computer vision, wearable technology and robotics. Evaluation and human oversight run through every discipline.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-border/40">
              {[
                { code: "CP-01", title: "Multi-agent AI", body: "Core technology. Specialised agents use causal reasoning to diagnose, decide and coordinate responses." },
                { code: "CP-02", title: "RF, radar and sensing", body: "Core technology. Through-material imaging, non-destructive testing and energy-harvesting sensor research." },
                { code: "CP-03", title: "Next-generation networks", body: "Core technology. Autonomous resilience for Open RAN and private 5G, with research towards 6G." },
                { code: "CP-04", title: "Digital twins and IoT", body: "Core technology. Sensor-fed models test decisions virtually before physical intervention." },
                { code: "CP-05", title: "Computer vision", body: "Applied engineering. Optical, thermal and X-ray analysis for inspection and robotic guidance." },
                { code: "CP-06", title: "Wearable technology", body: "Applied engineering. Flexible sensors, textile antennas and low-power wireless links." },
                { code: "CP-07", title: "Robotic engineering", body: "Applied engineering. Vision-guided systems for inspection in confined or hazardous spaces." },
                { code: "CP-08", title: "Responsible systems", body: "Human approval points, audit trails, clear agent boundaries and evaluation throughout development." },
              ].map((c, i) => (
                <motion.div
                  key={c.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className={`group relative p-7 lg:p-8 border-b border-border/40 md:[&:nth-child(odd)]:border-r lg:[&]:border-r lg:[&:nth-child(4n)]:border-r-0 border-border/40 hover:bg-muted/20 transition-colors`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                    {c.code}
                  </p>
                  <h3 className="font-display text-lg md:text-xl font-medium tracking-tight mb-3">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.body}
                  </p>
                  <ArrowUpRight className="absolute top-7 right-7 h-4 w-4 text-muted-foreground/40 group-hover:text-foreground transition-colors" strokeWidth={1.5} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Engage — methodology */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-5">
                  Section — How we engage
                </p>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                  Research, prototype,
                  <span className="block text-primary">pilot, product.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pl-8 lg:border-l border-border/60">
                <p className="text-foreground/70 leading-relaxed">
                  Our path starts with a research question. We test it against physics, build hardware and software together, and validate it under real operating conditions before product development.
                </p>
              </div>
            </div>

            <div className="border-y border-border/50 divide-y divide-border/50">
              {[
                {
                  code: "EG-01",
                  title: "Research",
                  tag: "Question",
                  description:
                    "Define the problem, examine the evidence and establish a technical baseline with research collaborators.",
                },
                {
                  code: "EG-02",
                  title: "Prototype",
                  tag: "Build",
                  description:
                    "RF, materials and AI engineers develop hardware and software together. Prototypes test assumptions and expose practical limits.",
                },
                {
                  code: "EG-03",
                  title: "Pilot",
                  tag: "Validate",
                  description:
                    "Work with industry and public-sector partners to evaluate systems under real conditions, documenting performance and failure modes.",
                },
                {
                  code: "EG-04",
                  title: "Product",
                  tag: "Mature",
                  description:
                    "Only validated technology moves towards platforms and licensable capabilities. Maturity is assessed for each initiative, not assumed.",
                },
              ].map((r, i) => (
                <motion.div
                  key={r.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="grid lg:grid-cols-12 gap-6 py-8 lg:py-10 px-2 hover:bg-foreground/[0.02] transition-colors group"
                >
                  <p className="lg:col-span-2 font-mono text-xs uppercase tracking-widest text-primary">
                    {r.code}
                  </p>
                  <h3 className="lg:col-span-4 font-display text-2xl lg:text-3xl font-medium tracking-tight leading-tight">
                    {r.title}
                  </h3>
                  <p className="lg:col-span-2 font-mono text-[10px] uppercase tracking-widest text-foreground/60 pt-2">
                    {r.tag}
                  </p>
                  <p className="lg:col-span-4 text-sm lg:text-base text-muted-foreground leading-relaxed">
                    {r.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission — editorial statement */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-16">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-5">
                  Section — Our mission
                </p>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                  Systems that sense
                  <span className="block text-primary">and recover.</span>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pl-8 lg:border-l border-border/60">
                <p className="text-foreground/70 leading-relaxed">
                  We were founded to make the systems that sense and connect the world able to look after themselves. Autonomous AI must be grounded in engineering, explain its decisions and remain accountable to people.
                </p>
              </div>
            </div>

            {/* Presence ledger */}
            <div className="border-y border-border/50 divide-y divide-border/50 mb-16">
              {[
                { code: "GB", entity: "Vizionminds LTD", location: "United Kingdom", status: "Registered" },
                { code: "NG", entity: "Vision Labs LTD", location: "Nigeria", status: "Operating" },
                { code: "US", entity: "Market Development", location: "United States", status: "Active" },
                { code: "AF", entity: "Emerging Markets", location: "Pan-Africa", status: "Building" },
              ].map((row, i) => (
                <motion.div
                  key={row.code}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 py-5 px-2 hover:bg-foreground/[0.02] transition-colors"
                >
                  <p className="font-mono text-xs text-primary">{row.code}</p>
                  <p className="font-display text-sm font-medium">{row.entity}</p>
                  <p className="text-sm text-muted-foreground hidden md:block">{row.location}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/60 text-right">{row.status}</p>
                </motion.div>
              ))}
            </div>

            {/* Squared CTAs */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center px-12 py-5 border border-foreground/30 hover:border-primary hover:bg-primary/10 text-foreground text-[11px] tracking-[0.4em] uppercase font-medium transition-all duration-300"
              >
                Partner With Us
                <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/impact"
                className="inline-flex items-center justify-center px-10 py-5 text-foreground/60 hover:text-foreground text-[11px] tracking-[0.4em] uppercase font-medium transition-colors"
              >
                Our Impact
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

export default Index;