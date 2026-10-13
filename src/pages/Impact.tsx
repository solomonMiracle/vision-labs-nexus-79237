import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { ArrowUpRight } from "lucide-react";

const focusAreas = [
 { n: "01", region: "Connectivity", title: "Understand faults across network boundaries.", body: "Multi-agent causal reasoning explores diagnosis and coordinated recovery across Open RAN, private 5G and cloud-native networks. Evaluation focuses on root-cause accuracy and the safety of proposed responses." },
 { n: "02", region: "Inspection", title: "Investigate what the eye cannot see.", body: "Through-material RF imaging and AI-assisted inspection research aim to support operators without opening or damaging structures. Validation must establish detection limits and reliability." },
 { n: "03", region: "Physical systems", title: "Test decisions before acting.", body: "Sensor-fed digital twins explore material behaviour and agricultural monitoring. Simulation provides a way to compare interventions before a physical change is made." },
];

const principles = [
  {
    code: "P-01",
    label: "Outcome over output",
    body: "We measure engagements against the client problem they solve, not the volume of deliverables produced.",
  },
  {
    code: "P-02",
    label: "Augment, do not displace",
    body: "Our systems are designed to amplify human expertise · clinical, financial, agricultural · never to replace it.",
  },
  {
    code: "P-03",
    label: "Governance from day one",
    body: "Every project is scoped against the regulatory and ethical frameworks of the region it operates in.",
  },
  {
    code: "P-04",
    label: "Long-horizon research",
    body: "We commit to research timelines that match the difficulty of the problem, not the cadence of a sales cycle.",
  },
];

const sectors = [
  {
    tag: "Agriculture",
    title: "AgriSpace",
    summary: "Exploratory research into crop planning, resource optimisation, and supply-chain visibility for producers across UK, US, and Pan-African regions.",
  },
  {
    tag: "Healthcare",
    title: "Medical",
    summary: "Research into clinical workflow support and health-system intelligence that augments · never replaces · the judgement of practitioners.",
  },
  {
    tag: "Financial Services",
    title: "Finance",
    summary: "Exploratory risk-aware decisioning, compliance automation, and operational intelligence inside strict governance frameworks.",
  },
];

const Impact = () => {
  return (
    <>
      <Helmet>
        <title>Impact | VizionMinds Technology Group</title>
        <meta name="description" content="Our intended applications and evaluation approach for autonomous AI, resilient networks, sensing and digital twins." />
        <link rel="canonical" href="https://www.viziontechnology.com/impact" />
        <meta property="og:title" content="Impact | VizionMinds Technology Group" />
        <meta property="og:description" content="Research applications for sensing, connectivity and operational resilience." />
        <meta property="og:url" content="https://www.viziontechnology.com/impact" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navigation />

        {/* HERO */}
        <section className="relative overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 z-0">
            <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-20">
              <source src="/impact-hero-video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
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
                  Impact · Where the work shows up
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
                  Research aimed at
                  <span className="block text-primary">systems that remain resilient.</span>
                </h1>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-4 lg:pl-6 border-l border-border/60"
              >
                <p className="text-base text-muted-foreground leading-relaxed">
                  Our work explores resilience in networks, inspection and physical assets. These are intended applications, not claims of measured deployment outcomes.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* REGIONAL FOCUS */}
        <section className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-12">
              Section 01 · Intended applications
            </p>

            <div className="space-y-14 lg:space-y-20">
              {focusAreas.map((f, i) => (
                <motion.div
                  key={f.n}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="grid lg:grid-cols-12 gap-8 lg:gap-12 border-t border-border/50 pt-10"
                >
                  <div className="lg:col-span-3">
                    <p className="font-mono text-sm text-primary">{f.n}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-2">{f.region}</p>
                  </div>
                  <div className="lg:col-span-9">
                    <h2 className="font-display text-2xl lg:text-4xl font-medium leading-tight tracking-tight mb-4">
                      {f.title}
                    </h2>
                    <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                      {f.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTORS */}
        <section className="border-t border-border/40 bg-muted/10">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-end justify-between gap-6 mb-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                    Section 02 · Exploratory sectors
                  </p>
                  <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight max-w-2xl">
                    Wider sector research.
                  </h2>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-px bg-border/50 border border-border/50">
                {sectors.map((s) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-background p-8 lg:p-10 flex flex-col gap-6 min-h-[18rem]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{s.tag}</p>
                    <h3 className="font-display text-2xl lg:text-3xl font-medium tracking-tight">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-auto">{s.summary}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRINCIPLES */}
        <section className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
              Section 03 · How we measure impact
            </p>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight max-w-3xl mb-12">
              Four operating principles that define every engagement.
            </h2>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {principles.map((p, i) => (
                <motion.div
                  key={p.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="border-t border-border/50 pt-6"
                >
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="font-mono text-xs text-primary">{p.code}</span>
                    <h3 className="font-display text-xl lg:text-2xl font-medium">{p.label}</h3>
                  </div>
                  <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">{p.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border/40">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-5xl mx-auto text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                Section 04 · Engage
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
                If your organisation is scoping
                <span className="block text-primary">applied AI work, we'd like to hear from you.</span>
              </h2>
              <div className="mt-10 flex flex-wrap gap-4 justify-center">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-7 py-3 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Start a conversation
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-7 py-3 border border-border text-sm font-medium hover:bg-foreground/5 transition-colors"
                >
                  About the group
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

export default Impact;
