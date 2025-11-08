import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedCarousel } from "@/components/ui/logo-carousel";
import { ArrowRight, Sparkles, Brain, Network, Cpu, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import { MusicProvider } from "@/contexts/MusicContext";

const Index = () => {
  return (
    <MusicProvider musicSrc="/minds-bg-music.mp3">
      <div className="min-h-screen bg-background">
        <Navigation />
      
      {/* Video Background */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30"
        >
          <source src="/hero-main-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Hero Section - Minimal & Bold */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm z-10" />

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-6xl mx-auto text-center space-y-12">
            {/* Main headline */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="block bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_auto]">
                  What We Build
                </span>
              </h1>
              
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
                Cutting-edge solutions across AI, Blockchain, and IoT for Africa and global markets
              </p>
            </motion.div>

            {/* Category tabs */}
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 lg:gap-12 pt-16">
              {[
                { icon: Brain, label: "AI Solutions", href: "/products" },
                { icon: Network, label: "Blockchain", href: "/products" },
                { icon: Cpu, label: "IoT Systems", href: "/products" },
                { icon: Sparkles, label: "Innovation", href: "/about" }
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
            <div className="pt-20">
              <div className="inline-flex flex-col items-center gap-2 opacity-60">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Explore</span>
                <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent animate-pulse" />
              </div>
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

      {/* R&D Focus Section */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 font-display">
                Research & Development
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  Our First R&D Project
                </span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Pioneering intelligent systems that transform how Africa learns, heals, and grows
              </p>
            </div>

            <FeaturesSectionWithHoverEffects />
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="absolute inset-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-10"
          >
            <source src="/hero-tech-video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold">
                <span className="text-foreground">Powered by</span>{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  Leading Technology
                </span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Neural Networks",
                  description: "Deep learning models that adapt to user behavior",
                  stat: "99.2%",
                  label: "Accuracy"
                },
                {
                  title: "Distributed Ledger",
                  description: "Blockchain infrastructure for data integrity",
                  stat: "100%",
                  label: "Secure"
                },
                {
                  title: "Edge Computing",
                  description: "Low-latency processing at the network edge",
                  stat: "<50ms",
                  label: "Response"
                },
                {
                  title: "Cloud Native",
                  description: "Scalable microservices architecture",
                  stat: "24/7",
                  label: "Uptime"
                }
              ].map((tech, index) => (
                <div
                  key={index}
                  className="glass-card p-6 rounded-2xl border border-border/30 hover:border-primary/50 transition-all duration-300 space-y-4 group"
                >
                  <div className="flex items-baseline gap-2">
                    <div className="font-display text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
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

      {/* Impact Vision */}
      <section className="py-24 md:py-32 relative overflow-hidden border-t border-border/50 z-20 bg-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  Shaping Tomorrow
                </span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Our research doesn't just solve today's problems—it anticipates tomorrow's challenges. 
                We're building intelligent systems that grow with their users, adapt to changing needs, 
                and scale across continents.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
              {[
                { value: "10+", label: "AI Models" },
                { value: "25+", label: "Research Papers" },
                { value: "5+", label: "Countries" },
                { value: "100K+", label: "Users Impacted" }
              ].map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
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
                <Link to="/impact">See Our Impact</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </MusicProvider>
  );
};

export default Index;
