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
              Products & Platforms
            </Badge>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold px-4">
              Proprietary{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                Software & Platforms
              </span>
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4 font-light">
              Scalable digital products built through internal R&D and designed for enterprise deployment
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
                In-House Innovation & Development
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Vizion Minds Technology Group develops proprietary software products and digital platforms through dedicated internal R&D. Our product portfolio addresses real-world challenges in critical sectors, bringing scalable technology solutions to market.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 md:mb-6">
                Our platforms integrate applied AI capabilities, secure cloud infrastructure, and modern software architecture. Products are designed to meet enterprise-grade standards while remaining accessible to organisations across the United Kingdom and Nigeria.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 rounded-full">
                  <Link to="/contact">Discuss Partnership</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto rounded-full">
                  <Link to="/about">About Our Group</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Platform Capabilities with Feature Component */}
          <div className="mb-12 md:mb-16">
            <Feature 
              badge="Capabilities"
              title="Product Development Focus"
              description="Our internal R&D produces scalable digital products with enterprise-grade architecture"
              features={[
                {
                  title: "Applied AI Integration",
                  description: "Intelligent automation and decision support capabilities embedded into platform architecture"
                },
                {
                  title: "Secure Cloud Infrastructure",
                  description: "Enterprise-grade hosting with data sovereignty and compliance considerations"
                },
                {
                  title: "Modular Architecture",
                  description: "Flexible system design enabling rapid customisation and integration"
                },
                {
                  title: "Analytics & Insights",
                  description: "Data visualisation and reporting capabilities for informed decision-making"
                },
                {
                  title: "Cross-Sector Application",
                  description: "Products designed for deployment across agriculture, healthcare, and finance"
                },
                {
                  title: "API-First Design",
                  description: "Interoperability with existing enterprise systems and third-party services"
                }
              ]}
            />
          </div>

          {/* CTA Section */}
          <div className="glass-card p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 px-4">
              Partner With Us
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 px-4">
              Explore how our products and platforms can support your organisation's technology objectives.
            </p>
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 rounded-full">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
