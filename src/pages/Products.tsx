import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Feature } from "@/components/ui/feature-with-advantages";
import { Brain, FlaskConical, Leaf, Stethoscope, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden pt-20 pb-12 px-4">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          >
            <source src="/products-video.mp4" type="video/mp4" />
          </video>
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background z-0" />
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-4 md:space-y-6">
            <Badge variant="secondary" className="px-3 md:px-4 py-1.5 text-xs md:text-sm bg-primary/10 text-primary border-primary/20 font-display">
              <FlaskConical className="w-3 h-3 md:w-4 md:h-4 mr-2 inline" />
              Innovation & R&D
            </Badge>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold px-4">
              Innovation Tracks &{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                R&D Initiatives
              </span>
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4 font-light">
              Early-stage research and prototyping across agentic AI and intelligent systems, building toward future products and platforms
            </p>
          </div>
        </div>
      </section>

      {/* R&D Overview */}
      <section className="py-12 md:py-16 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <div className="glass-card p-6 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6">
                Research-Driven Innovation
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                VizionMinds Technology Group is in early-stage development, focused on applied research into agentic AI and intelligent systems. Our innovation tracks explore how emerging technologies can address real-world challenges across critical sectors.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 md:mb-6">
                We are building toward in-house software products and platforms. Currently, our work centres on prototyping, technical research, and concept validation—laying the groundwork for future deployment across the United Kingdom, United States, and Pan-African markets.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 rounded-full">
                  <Link to="/contact">Discuss Collaboration</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto rounded-full">
                  <Link to="/about">About Our Group</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Innovation Tracks */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16">
            <div className="text-center mb-8">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                Active Innovation Tracks
              </h2>
              <p className="text-sm md:text-base text-muted-foreground mt-2">
                Research areas with high potential for future product development
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* AgriSpace */}
              <div className="glass-card p-6 border border-border/50 hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">AgriSpace</h3>
                <p className="text-sm text-primary font-medium mb-3">Intelligent Agriculture</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Researching agentic AI for crop planning, resource optimisation, and supply chain intelligence. Early-stage prototyping for smallholder and commercial farming.
                </p>
              </div>

              {/* Medical */}
              <div className="glass-card p-6 border border-border/50 hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center mb-4">
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">Medical</h3>
                <p className="text-sm text-primary font-medium mb-3">Healthcare Intelligence</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Exploring AI-assisted clinical decision support and operational efficiency. Research focused on responsible AI deployment in healthcare settings.
                </p>
              </div>

              {/* Finance */}
              <div className="glass-card p-6 border border-border/50 hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center mb-4">
                  <Landmark className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">Finance</h3>
                <p className="text-sm text-primary font-medium mb-3">Intelligent Financial Systems</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Investigating agentic AI for compliance automation, risk assessment, and financial operations within regulatory frameworks.
                </p>
              </div>
            </div>
          </div>

          {/* Technical Research Focus */}
          <div className="mb-12 md:mb-16">
            <Feature 
              badge="Technical Focus"
              title="Research & Prototyping Areas"
              description="Our R&D explores emerging technologies and their practical application"
              features={[
                {
                  title: "Agentic AI Systems",
                  description: "Research into AI agents that can reason, plan, and act with increasing autonomy within defined boundaries"
                },
                {
                  title: "Data-Driven Intelligence",
                  description: "Exploring analytics and decision support systems for complex operational environments"
                },
                {
                  title: "Responsible AI Frameworks",
                  description: "Developing governance and ethical guidelines for AI deployment in sensitive sectors"
                },
                {
                  title: "Scalable Architecture",
                  description: "Prototyping modern infrastructure patterns for future product deployment"
                },
                {
                  title: "Cross-Sector Application",
                  description: "Researching how core AI capabilities can transfer across agriculture, healthcare, and finance"
                },
                {
                  title: "Integration Patterns",
                  description: "Exploring interoperability with existing enterprise systems and third-party services"
                }
              ]}
            />
          </div>

          {/* Early-Stage Status */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <div className="glass-card p-6 md:p-8 border-2 border-primary/20">
              <h3 className="font-display text-xl md:text-2xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                Our Development Stage
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-center">
                VizionMinds Technology Group is in early-stage development. Our current focus is on applied research, prototyping, and concept validation. We are building the technical foundations, team capabilities, and strategic partnerships needed to bring future products to market. This positioning allows us to explore emerging AI capabilities thoughtfully and responsibly.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="glass-card p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 px-4">
              Collaborate With Us
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 px-4">
              We welcome partnerships with organisations interested in applied AI research, pilot projects, or exploring how intelligent systems could support their operations.
            </p>
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 rounded-full">
              <Link to="/contact">Start a Conversation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;