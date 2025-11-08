import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Feature } from "@/components/ui/feature-with-advantages";
import { Brain } from "lucide-react";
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
              <Brain className="w-3 h-3 md:w-4 md:h-4 mr-2 inline" />
              Our Technology
            </Badge>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold px-4">
              The{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                Agentic Platform
              </span>
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4 font-light">
              Meet the next-generation intelligent system that learns, adapts, and assists in real-time
            </p>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section className="py-12 md:py-16 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <div className="glass-card p-6 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6">
                Your Smart Digital Companion
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 md:mb-6">
                Our flagship agentic AI-powered platform serves as an intelligent digital companion designed to revolutionize how you interact with technology. Built on cutting-edge AI, blockchain, and cloud infrastructure.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 rounded-full">
                  <Link to="/contact">Request Demo</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto rounded-full">
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Platform Capabilities with Feature Component */}
          <div className="mb-12 md:mb-16">
            <Feature 
              badge="Platform"
              title="Platform Capabilities"
              description="Comprehensive intelligent system powered by cutting-edge AI, blockchain, and cloud infrastructure"
              features={[
                {
                  title: "Conversational AI",
                  description: "Natural language processing powered by advanced LLMs for intelligent interactions"
                },
                {
                  title: "Data Visualization",
                  description: "Dynamic dashboards with real-time updates and comprehensive analytics"
                },
                {
                  title: "Blockchain Trust",
                  description: "Decentralized verification ensuring transparency and security"
                },
                {
                  title: "Learning Algorithms",
                  description: "Self-improving AI that adapts to your patterns and preferences"
                },
                {
                  title: "Real-Time Processing",
                  description: "Lightning-fast response times for instant decision-making"
                },
                {
                  title: "Cross-Sector Integration",
                  description: "Unified intelligence across education, healthcare, and finance"
                }
              ]}
            />
          </div>

          {/* CTA Section */}
          <div className="glass-card p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 px-4">
              Ready to Experience the Future?
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 px-4">
              Join the waitlist for early access to our agentic AI platform.
            </p>
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 rounded-full">
              <Link to="/contact">Request Early Access</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
