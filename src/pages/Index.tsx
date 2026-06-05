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
import heroLogo from "@/assets/vizionmind-logo-new.png";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>VizionMinds Technology Group | Applied AI</title>
        <meta name="description" content="Research-driven applied AI consultancy. Agentic systems, enterprise R&D, and capability building across the UK, US, and Pan-African markets." />
        <link rel="canonical" href="https://www.viziontechnology.com/" />
        <meta property="og:title" content="VizionMinds Technology Group | Applied AI" />
        <meta property="og:description" content="Research-driven applied AI consultancy. Agentic systems, enterprise R&D, and capability building across the UK, US, and Pan-African markets." />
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
              <img src={heroLogo} alt="Vizion Minds Technology Group Logo" className="w-10 h-10 object-contain" />
              <span className="text-[11px] tracking-[0.45em] uppercase text-foreground/70 font-medium">
                Here and Now
              </span>
            </motion.div>

            {/* Massive cinematic headline with accent block on V */}
            <motion.h1
              className="font-display font-bold tracking-tight leading-[0.9] mb-10 text-6xl md:text-8xl lg:text-[8.5rem]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <span className="sr-only">Vizion Minds — Applied AI Research</span>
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
                A research-driven applied AI group engineering agentic systems and intelligent
                enterprise capability across the United Kingdom, United States, and Pan-African markets.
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
                to="/contact"
                className="group inline-flex items-center justify-center px-12 py-5 border border-foreground/30 hover:border-primary hover:bg-primary/10 text-foreground text-[11px] tracking-[0.4em] uppercase font-medium transition-all duration-300"
              >
                Let's Go
                <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-10 py-5 text-foreground/60 hover:text-foreground text-[11px] tracking-[0.4em] uppercase font-medium transition-colors"
              >
                Discover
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
              text: "Agentic AI, intelligent systems, and enterprise-grade architecture engineered for the next decade.",
            },
            {
              label: "Innovation",
              text: "Applied research and capability-building across frontier technologies and emerging markets.",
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


      {/* What We Do Section */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 font-display">
                What We Do
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  Early-Stage Innovation
                </span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                We combine research, consulting, and capability-building to advance applied AI and intelligent systems, with a vision to develop in-house software products.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: FlaskConical,
                  title: "Research & Development",
                  description: "We conduct applied research into agentic AI and intelligent systems, exploring prototypes and early-stage product concepts across critical sectors."
                },
                {
                  icon: Brain,
                  title: "Applied AI Consulting",
                  description: "We advise organisations on integrating AI capabilities, designing intelligent systems, and building internal capacity for emerging technologies."
                },
                {
                  icon: GraduationCap,
                  title: "Capability Building & Training",
                  description: "We provide technical training and capability development programmes, helping teams build skills in AI, data, and modern software engineering."
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  className="glass-card p-8 rounded-2xl border border-border/30 hover:border-primary/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <service.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="font-display text-xl font-bold text-foreground mb-4">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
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
                  Long-horizon platforms.
                  <br />
                  <span className="text-primary">Engineered with intent.</span>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-foreground/70 leading-relaxed">
                  Three institutional-grade platforms are under active research and development across the
                  group. Each is positioned to mature into enterprise software for institutions operating in
                  complex, regulated, or data-intensive environments.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-px bg-border/40">
              {[
                {
                  icon: BarChart3,
                  name: "Analytical Intelligence",
                  tagline: "Sophisticated analytical infrastructure",
                  desc: "Unified data, agentic reasoning, and governed decision workflows for enterprise environments.",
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
                  desc: "Live digital representations of physical and operational systems for simulation and decision support.",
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

      {/* Partners Carousel */}
      <AnimatedCarousel 
        title="Powered by Leading Technologies"
        logos={[
          "https://cdn.worldvectorlogo.com/logos/react-2.svg",
          "https://cdn.worldvectorlogo.com/logos/typescript.svg",
          "https://cdn.worldvectorlogo.com/logos/tailwindcss.svg",
          "https://cdn.worldvectorlogo.com/logos/postgresql.svg",
          "https://cdn.worldvectorlogo.com/logos/openai-2.svg",
          "https://cdn.worldvectorlogo.com/logos/stripe-4.svg",
          "https://cdn.worldvectorlogo.com/logos/docker.svg",
          "https://cdn.worldvectorlogo.com/logos/kubernetes.svg",
          "https://cdn.worldvectorlogo.com/logos/aws-2.svg",
          "https://cdn.worldvectorlogo.com/logos/python-5.svg"
        ]}
        autoPlay={true}
        autoPlayInterval={3000}
        itemsPerViewMobile={3}
        itemsPerViewDesktop={5}
        logoContainerWidth="w-40"
        logoContainerHeight="h-20"
        logoImageHeight="h-12"
        padding="py-16 lg:py-24"
      />

      {/* Innovation Tracks Section */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 font-display">
                Innovation Tracks
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  R&D Focus Areas
                </span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Exploring intelligent technologies across sectors with high potential for future product development
              </p>
            </div>

            <FeaturesSectionWithHoverEffects />
          </div>
        </div>
      </section>

      {/* Technology Capabilities */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source src="/hero-tech-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background/50" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold">
                <span className="text-foreground">Research Areas &</span>{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  Technical Focus
                </span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Agentic Intelligence",
                  description: "AI systems that reason, adapt, and operate with increasing autonomy",
                  stat: "Research",
                  label: "Focus"
                },
                {
                  title: "Responsible AI",
                  description: "Ethical frameworks and governance for intelligent systems",
                  stat: "Aligned",
                  label: "Development"
                },
                {
                  title: "Data-Driven Systems",
                  description: "Analytics and decision support for complex environments",
                  stat: "Insights",
                  label: "Driven"
                },
                {
                  title: "Scalable Architecture",
                  description: "Modern infrastructure designed for future product deployment",
                  stat: "Global",
                  label: "Ready"
                }
              ].map((tech, index) => (
                <div
                  key={index}
                  className="glass-card p-6 rounded-2xl border border-border/30 hover:border-primary/50 transition-all duration-300 space-y-4 group"
                >
                  <div className="flex items-baseline gap-2">
                    <div className="font-display text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      {tech.stat}
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{tech.label}</div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground">{tech.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tech.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  Our Mission
                </span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                To advance applied AI research and development, building the foundation for intelligent systems that operate responsibly within complex environments. We believe in technology that augments human capability—designed thoughtfully, deployed ethically, and built to create lasting value.
              </p>
            </div>

            {/* Global Presence */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
              {[
                { value: "UK", label: "Vizionminds LTD" },
                { value: "Nigeria", label: "Vision Labs LTD" },
                { value: "US", label: "Market Focus" },
                { value: "Pan-Africa", label: "Emerging Markets" }
              ].map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="font-display text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-12">
              <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 rounded-full shadow-glow group">
                <Link to="/contact" className="flex items-center gap-2">
                  Partner With Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto px-10 py-6 rounded-full border-2 border-primary/50 hover:border-primary">
                <Link to="/impact">Our Impact</Link>
              </Button>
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