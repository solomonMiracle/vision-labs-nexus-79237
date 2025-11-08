import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import AboutSection1 from "@/components/ui/about-section-1";
import { Target, Users, Lightbulb, Rocket } from "lucide-react";
import founderImage from "@/assets/founder-new.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section with Video Background */}
      <section className="relative overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          >
            <source src="/about-bg-video.mp4" type="video/mp4" />
          </video>
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background z-0" />
        
        <AboutSection1 />
      </section>

      {/* Mission Section */}
      <section className="py-8 md:py-12 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6 md:p-10 mb-12 md:mb-16">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                Our Mission
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Vision Labs is a product-led innovation company dedicated to designing and deploying scalable digital technologies that address real-world challenges in Africa, the UK, and beyond. Our focus is on creating intelligent systems powered by AI, blockchain, and cloud computing — technologies that promote transparency, inclusivity, and sustainable digital transformation across sectors like education, healthcare, finance, and enterprise.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
            {[
              {
                icon: Target,
                title: "Innovation First",
                description: "Pushing boundaries with cutting-edge technology",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                icon: Users,
                title: "People Centered",
                description: "Building solutions that truly serve communities",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                icon: Lightbulb,
                title: "Transparency",
                description: "Open, honest, and accountable in everything we do",
                gradient: "from-yellow-500 to-orange-500"
              },
              {
                icon: Rocket,
                title: "Impact Driven",
                description: "Creating measurable change in Africa's digital economy",
                gradient: "from-cyan-500 to-blue-500"
              }
            ].map((value, index) => (
              <div key={index} className="glass-card p-5 md:p-6 text-center hover:shadow-lg transition-all duration-300 border border-border/50 group">
                <div className={`w-10 h-10 md:w-12 md:h-12 mx-auto rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform`}>
                  <value.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="font-display text-base md:text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Current Development Stage */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <div className="glass-card p-6 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6">
                Current Development Stage
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 md:mb-6">
                Vision Labs is currently in the R&D and prototyping phase, actively developing its first product — an agentic AI-powered platform designed to serve as a smart digital companion that learns, adapts, and assists in real-time decision-making and automation.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                {[
                  { emoji: "🤖", title: "Conversational AI Agents", desc: "Using advanced LLM integration" },
                  { emoji: "📊", title: "Dynamic Data Visualization", desc: "Real-time insights and analytics" },
                  { emoji: "🔐", title: "Blockchain Trust Verification", desc: "Decentralized security" },
                  { emoji: "🎯", title: "Cross-Sector Intelligence", desc: "Education, healthcare, and finance" }
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-display text-sm md:text-base font-bold mb-1">{item.emoji} {item.title}</h4>
                    <p className="text-xs md:text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Founder Section */}
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
                Our Founder
              </h2>
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden flex-shrink-0 border-4 border-primary/20">
                  <img 
                    src={founderImage} 
                    alt="Founder" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-display text-xl md:text-2xl font-bold mb-3 md:mb-4">Vision & Leadership</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    Founded with a vision to bridge Africa's digital divide, Vision Labs brings together expertise in AI, blockchain, and enterprise software development. Our leadership team is committed to creating technologies that are not just innovative, but also accessible and impactful for communities across the continent.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
