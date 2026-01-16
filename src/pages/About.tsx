import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import AboutSection1 from "@/components/ui/about-section-1";
import { Target, Users, Lightbulb, Rocket, Cpu, GraduationCap, Stethoscope, Landmark, Leaf, Brain, Shield } from "lucide-react";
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

      {/* About VisionMinds Section */}
      <section className="py-8 md:py-12 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6 md:p-10 mb-12 md:mb-16">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                About VisionMinds
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                VisionMinds is a product-led technology company dedicated to building intelligent, scalable applications that address complex challenges across critical sectors. We design and develop modern digital systems powered by agentic artificial intelligence, enabling technology to reason, adapt, and operate autonomously within clearly defined goals and governance frameworks.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Our approach combines advanced software engineering, applied AI, and responsible system design to create solutions that are practical, secure, and built for long-term impact. We operate across the UK, United States, and Pan-African markets, delivering technologies that support economic growth, institutional efficiency, and societal resilience.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                In addition to product development, VisionMinds provides technology consulting, training, and development services, helping organisations and individuals adopt emerging technologies, build internal capability, and deploy intelligent systems effectively.
              </p>
            </div>
          </div>

          {/* What We Do Section */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
              What We Do
            </h2>
            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              {[
                {
                  icon: Cpu,
                  title: "Product Development",
                  description: "We design and build technology-focused applications with a strong emphasis on AI-enabled and agentic systems. Our products are developed to scale, integrate seamlessly into real-world environments, and deliver measurable outcomes.",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Brain,
                  title: "Agentic AI Systems",
                  description: "We embed agentic AI into products to enable systems that can analyse information, make decisions, and take action autonomously—while remaining aligned with human oversight, ethical standards, and regulatory requirements.",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  icon: GraduationCap,
                  title: "Technology Consulting & Training",
                  description: "We support organisations through technology strategy, system architecture, software development, and technical training. Our goal is to bridge the gap between innovation and implementation, ensuring advanced technologies deliver real value.",
                  gradient: "from-yellow-500 to-orange-500"
                }
              ].map((item, index) => (
                <div key={index} className="glass-card p-5 md:p-6 hover:shadow-lg transition-all duration-300 border border-border/50 group">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                  </div>
                  <h3 className="font-display text-lg md:text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Focus Areas & Projects */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
              Our Focus Areas & Projects
            </h2>
            
            {/* AgriSpace */}
            <div className="glass-card p-6 md:p-8 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <Leaf className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold">AgriSpace</h3>
                  <p className="text-sm text-primary font-medium">Intelligent Agriculture & Food Systems</p>
                </div>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                In AgriSpace, we implement advanced digital technologies to support farmers across the UK, United States, and Pan-African communities. Our aim is to modernise agricultural systems by enabling smarter decision-making, improved productivity, and sustainable resource use.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                By integrating agentic AI, data analytics, and digital platforms, we develop solutions that assist with crop planning, resource optimisation, environmental monitoring, and supply chain intelligence. These systems are designed to adapt to local farming conditions while remaining scalable across regions—supporting both smallholder and commercial farming operations.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Our objective is to empower agricultural communities with accessible, intelligent tools that strengthen food security, resilience, and long-term economic opportunity.
              </p>
            </div>

            {/* Medical */}
            <div className="glass-card p-6 md:p-8 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold">Medical</h3>
                  <p className="text-sm text-primary font-medium">Intelligent Healthcare & Digital Health Systems</p>
                </div>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Within the medical and healthcare space, we focus on building intelligent digital systems that support healthcare providers, clinicians, and institutions. Our work explores how agentic AI can enhance care delivery, operational efficiency, and decision support—without replacing critical human judgement.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                We design systems that assist with clinical workflows, operational coordination, data-driven insights, and healthcare system optimisation, while prioritising data security, ethical AI use, and regulatory compliance.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Our goal is to contribute to healthcare systems that are more efficient, responsive, and capable of meeting growing demand through intelligent, human-centred technology.
              </p>
            </div>

            {/* Finance */}
            <div className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                  <Landmark className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold">Finance</h3>
                  <p className="text-sm text-primary font-medium">Intelligent Financial & Compliance-Aware Systems</p>
                </div>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                In finance, we develop technology solutions that enable smarter financial operations, intelligent automation, and risk-aware decision-making. By embedding agentic AI, we aim to build systems capable of operating autonomously within defined regulatory, compliance, and governance boundaries.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Our focus includes intelligent financial workflows, data-driven risk assessment, compliance automation, and operational optimisation. These systems are designed to enhance transparency, efficiency, and trust across financial environments.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                We prioritise building financial technologies that are secure, accountable, and aligned with institutional and regulatory expectations, while remaining adaptable to evolving market conditions.
              </p>
            </div>
          </div>

          {/* Our Aim */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <div className="glass-card p-6 md:p-10 border-2 border-primary/20">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                Our Aim
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Our aim is to embed agentic artificial intelligence into critical sectors, creating systems that can reason, adapt, and act responsibly within complex environments. We believe the future of technology lies in intelligent systems that work alongside humans, augmenting decision-making rather than replacing it.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                At VisionMinds, we focus on building technologies that deliver measurable economic value, respect data sovereignty, and contribute meaningfully to sustainable development across regions and industries.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
              Our Values
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                {
                  icon: Target,
                  title: "Innovation First",
                  description: "Pushing boundaries with cutting-edge agentic AI technology",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Users,
                  title: "Human-Centred",
                  description: "Building systems that augment, not replace, human decision-making",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  icon: Shield,
                  title: "Responsible AI",
                  description: "Ethical, secure, and compliant with governance frameworks",
                  gradient: "from-yellow-500 to-orange-500"
                },
                {
                  icon: Rocket,
                  title: "Impact Driven",
                  description: "Creating measurable change across global markets",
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
          </div>

          {/* Founder Section */}
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
                Our Leadership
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
                    VisionMinds brings together expertise in advanced software engineering, applied AI, and responsible system design. Our leadership team is committed to creating technologies that are not just innovative, but also practical, secure, and built for long-term impact across the UK, United States, and Pan-African markets.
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
