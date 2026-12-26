import { ResearchPhotography } from "@/components/ui/research-photography";
import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { ImpactStories } from "@/components/ui/evidence-impact";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { ArrowUpRight } from "lucide-react";

const focusAreas = [
  { n: "01", region: "Autonomous networks", title: "Finding causes, not only faults.", body: "Our research investigates interoperability barriers and multi-agent architectures for autonomous resilience across Open RAN, private 5G and cloud-native networks. The aim is to explain a fault and coordinate recovery across system boundaries." },
  { n: "02", region: "Sensing and materials", title: "Intelligence close to the physical system.", body: "Research themes include miniaturised energy harvesting, RF imaging and AI-enabled sensing. We explore communication through water, soil and concrete, and digital modelling for materials and agricultural environments." },
  { n: "03", region: "Research partnerships", title: "A multidisciplinary collaboration network.", body: "Our research and collaboration network includes Manchester Metropolitan University, the University of Salford, the University of Uyo, TISG Ltd and Twin-Insight. Discussions with the University of East London are ongoing. We welcome research organisations, industry and public bodies working on sensing, connectivity and autonomous systems." }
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
    body: "Our systems support engineering judgement. Human approval, clear agent boundaries and audit trails remain part of the design.",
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
  { tag: "Connectivity", title: "Network resilience", summary: "Multi-agent causal reasoning for fault diagnosis and recovery in disaggregated networks. We contribute AI integration and system-validation expertise to collaborative research." },
  { tag: "Sensing", title: "Physical intelligence", summary: "RF and radar imaging, low-power sensors and digital twins. We work at the boundary between hardware, signals and autonomous decisions." },
  { tag: "Applied engineering", title: "Field systems", summary: "Computer vision, wearable technology and robotics carry the core into inspection, monitoring and intervention. These remain development directions, not deployed product claims." }
];

const Impact = () => {
  return (
    <>
      <Helmet>
        <title>Research and Partnerships · VizionMinds</title>
        <meta name="description" content="Explore research in autonomous network resilience, sensing and digital twins, and collaborate with VizionMinds on consortia and technology pilots." />
        <link rel="canonical" href="https://www.viziontechnology.com/impact" />
        <meta property="og:title" content="Research and Partnerships · VizionMinds" />
        <meta property="og:description" content="Explore research in autonomous network resilience, sensing and digital twins, and collaborate with VizionMinds on consortia and technology pilots." />
        <meta property="og:url" content="https://www.viziontechnology.com/impact" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground impact-editorial">
        <Navigation />
      <CinematicJourney showRail={false} continuous>

        {/* HERO */}
        <section className="relative overflow-hidden border-b border-border/40">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(36,116,131,0.19),transparent_60%)]" />

          <div className="container mx-auto px-6 lg:px-10 pt-32 pb-20 lg:pt-40 lg:pb-28 relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 items-end">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                  Impact · Research and partnerships
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
                  Research grounded in
                  <span className="block text-primary">real engineering problems.</span>
                </h1>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-4 lg:pl-6 border-l border-border/60"
              >
                <p className="text-base text-muted-foreground leading-relaxed">
                  Explore laboratory visits, practical demonstrations, education and entrepreneurship initiatives, and research collaboration. We distinguish current activities from plans and development milestones.
                </p>
              </motion.div>
            </div>
            <nav aria-label="Impact stories" className="flex flex-wrap gap-x-7 gap-y-3 mt-10 text-sm text-foreground/80">
              <a href="#research-photos" className="border-b border-[#79d7d1]/50 pb-2 hover:text-[#79d7d1]">Research &amp; engineering</a>
              <a href="#community" className="border-b border-primary/50 pb-2 hover:text-primary">Education &amp; enterprise</a>
              <a href="#vx-international" className="border-b border-primary/50 pb-2 hover:text-primary">Global engagement</a>
              <a href="#asset-vizion-alliance" className="border-b border-primary/50 pb-2 hover:text-primary">Research collaboration</a>
            </nav>
          </div>
        </section>

        <CinematicScene id="research-photos"><ResearchPhotography /></CinematicScene>
        <CinematicScene id="community"><ImpactStories detail /></CinematicScene>
        {/* REGIONAL FOCUS */}
        <CinematicScene id="page-scene-2"><div className="marketing-scene-inner"><section className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-12">
              Research and collaboration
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
        </section></div></CinematicScene>

        {/* SECTORS */}
        <CinematicScene id="page-scene-3"><div className="marketing-scene-inner"><section className="border-t border-border/40 bg-muted/10">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-end justify-between gap-6 mb-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                    Collaboration areas
                  </p>
                  <h2 className="font-display text-3xl lg:text-5xl font-semibold tracking-tight max-w-2xl">
                    Three areas for collaborative R&D.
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
        </section></div></CinematicScene>

        {/* PRINCIPLES */}
        <CinematicScene id="page-scene-4"><div className="marketing-scene-inner"><section className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-6xl mx-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
              How we measure impact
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
        </section></div></CinematicScene>

        {/* CTA */}
        <CinematicScene id="page-scene-5"><div className="marketing-scene-inner"><section className="border-t border-border/40">
          <div className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-5xl mx-auto text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                Engage
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
                Building a consortium in
                <span className="block text-primary">sensing, connectivity or autonomous AI?</span>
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
        </section></div></CinematicScene>

        <CinematicScene id="page-connect" footer><Footer /></CinematicScene>
      </CinematicJourney>
      </div>
    </>
  );
};

export default Impact;
