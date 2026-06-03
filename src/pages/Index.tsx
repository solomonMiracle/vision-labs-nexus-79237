import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedCarousel } from "@/components/ui/logo-carousel";
import { ArrowRight, Brain, Lightbulb, Users, Target, Shield, Zap, FlaskConical, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import heroLogo from "@/assets/vizionmind-logo.jpeg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Video Background */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/hero-main-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/50" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-background/40 z-10" />

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-6xl mx-auto text-center space-y-12">
            {/* Main headline */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={heroLogo}
                alt="VizionMinds Technology Group"
                className="mx-auto object-contain w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mb-4"
              />

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-background/40 backdrop-blur-sm text-[10px] md:text-xs uppercase tracking-[0.25em] text-foreground/70 font-medium mx-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Enterprise Applied AI · UK · US · Pan-Africa
              </div>

              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="block text-foreground">Engineering the Future of</span>
                <span className="block bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_auto] mt-2">
                  Intelligent Enterprise
                </span>
              </h1>

              <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
                VizionMinds Technology Group is a research-driven applied AI consultancy. We design agentic systems, advise on AI transformation, and build enterprise-grade capability for organisations operating at the frontier of intelligent technology across the <strong className="text-foreground/90">UK</strong>, <strong className="text-foreground/90">United States</strong>, and <strong className="text-foreground/90">Pan-African markets</strong>.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 rounded-full shadow-glow group">
                <Link to="/contact" className="flex items-center gap-2">
                  Start a Conversation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto px-10 py-6 rounded-full border-2 border-primary/50 hover:border-primary">
                <Link to="/about">Learn About Us</Link>
              </Button>
            </motion.div>

            {/* Enterprise trust signals */}
            <motion.div
              className="pt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground/70 mb-6">
                Trusted Engineering Principles
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 md:gap-x-12">
                {[
                  { icon: Shield, label: "Responsible AI Governance" },
                  { icon: Zap, label: "Enterprise-Grade Architecture" },
                  { icon: Brain, label: "Agentic Intelligence" },
                  { icon: Target, label: "Outcome-Driven Delivery" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-foreground/60 hover:text-foreground transition-colors">
                    <item.icon className="w-4 h-4 text-primary" />
                    <span className="text-xs md:text-sm font-medium tracking-wide uppercase">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Category tabs */}
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 lg:gap-12 pt-12">
              {[
                { icon: FlaskConical, label: "R&D & Prototyping", href: "/products" },
                { icon: Brain, label: "Agentic AI Systems", href: "/products" },
                { icon: GraduationCap, label: "Consulting & Training", href: "/about" },
                { icon: Target, label: "Strategic Advisory", href: "/contact" }
              ].map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className="group flex items-center gap-3 px-6 py-3 rounded-full glass-card border border-border/30 hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
                >
                  <item.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-sm md:text-base text-foreground/80 group-hover:text-foreground transition-colors font-medium">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Scroll indicator */}
            <div className="pt-16">
              <div className="inline-flex flex-col items-center gap-2 opacity-60">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Explore</span>
                <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent animate-pulse" />
              </div>
            </div>
          </div>
        </div>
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
  );
};

export default Index;