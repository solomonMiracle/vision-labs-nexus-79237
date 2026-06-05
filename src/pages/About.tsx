import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import AboutSection1 from "@/components/ui/about-section-1";
import { Target, Users, Rocket, Cpu, GraduationCap, Stethoscope, Landmark, Leaf, Brain, Shield, FlaskConical, BookOpen, Building2, MapPin, Hash } from "lucide-react";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | VizionMinds Technology Group</title>
        <meta name="description" content="Research-driven applied AI company operating across the UK, US, and Pan-African markets through Vizionminds LTD and Vision Labs LTD." />
        <link rel="canonical" href="https://www.viziontechnology.com/about" />
        <meta property="og:title" content="About Us | VizionMinds Technology Group" />
        <meta property="og:description" content="Research-driven applied AI company operating across the UK, US, and Pan-African markets through Vizionminds LTD and Vision Labs LTD." />
        <meta property="og:url" content="https://www.viziontechnology.com/about" />
      </Helmet>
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

      {/* About Vizion Minds Technology Group Section */}
      <section className="py-8 md:py-12 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6 md:p-10 mb-12 md:mb-16">
              <h1 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                About VizionMinds Technology Group
              </h1>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                VizionMinds Technology Group is an early-stage, research-driven applied AI company operating across the <strong>United Kingdom</strong>, <strong>United States</strong>, and <strong>Pan-African markets</strong>. We specialise in consulting, capability-building, and research & development for agentic AI and intelligent systems.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                The group operates through two registered entities: <strong>Vizionminds LTD</strong> (United Kingdom) and <strong>Vision Labs LTD</strong> (Nigeria). This structure enables us to deliver technology solutions with global standards while maintaining deep regional expertise across emerging markets.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                As a research-focused organisation, we balance advisory services with exploratory R&D. Our consulting practice supports clients through technology strategy, AI implementation, and digital transformation. Simultaneously, our research teams explore prototypes and early-stage concepts with a goal to develop in-house software products and platforms in the future.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                This research-driven model allows us to stay at the forefront of applied AI developments, bringing emerging insights to our consulting engagements while building the foundations for future product innovation.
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
                  icon: FlaskConical,
                  title: "Research & Development",
                  description: "We conduct applied research into intelligent systems. Our R&D explores prototypes, early-stage product concepts, and technical innovations across critical sectors, building toward future in-house software and platforms.",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Brain,
                  title: "Applied AI Consulting",
                  description: "We advise organisations on integrating AI capabilities, designing intelligent systems, and implementing responsible AI practices. Our consulting bridges the gap between emerging technology and practical business application.",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  icon: GraduationCap,
                  title: "Capability Building & Training",
                  description: "We provide technical training and capability development programmes. Our focus includes technical literacy, system design, and modern software engineering, helping teams build skills for the future of work.",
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

          {/* Innovation Tracks & R&D Initiatives */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
              Innovation Tracks & R&D Initiatives
            </h2>
            
            {/* AgriSpace */}
            <div className="glass-card p-6 md:p-8 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <Leaf className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold">AgriSpace</h3>
                  <p className="text-sm text-primary font-medium">Research Track: Intelligent Agriculture</p>
                </div>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Our AgriSpace initiative explores how agentic AI and data-driven systems can support agricultural communities across the UK, United States, and Pan-African regions. This research track investigates intelligent crop planning, resource optimisation, and supply chain visibility.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                We are in early-stage development, prototyping concepts that could help farmers make smarter decisions, reduce waste, and strengthen food security. Our goal is to build the foundation for future agricultural technology products.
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
                  <p className="text-sm text-primary font-medium">Research Track: Healthcare Intelligence</p>
                </div>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Within healthcare, our research explores how intelligent systems can support clinical decision-making, operational efficiency, and care coordination, without replacing human judgement. We prioritise responsible deployment and regulatory alignment.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                This is an early-stage R&D initiative focused on understanding how intelligent systems can augment healthcare professionals. We are researching prototypes for clinical workflow support and health system optimisation.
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
                  <p className="text-sm text-primary font-medium">Research Track: Intelligent Financial Systems</p>
                </div>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Our finance research track investigates how agentic AI can enable smarter financial operations, risk-aware decision-making, and compliance automation. We focus on systems designed to operate within strict regulatory and governance frameworks.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                This is exploratory R&D aimed at understanding the potential for AI in financial services. We are researching concepts for intelligent compliance, data-driven risk assessment, and operational automation.
              </p>
            </div>
          </div>

          {/* Technology Consulting & Training */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16">
            <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
              Technology Consulting & Training
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card p-6 md:p-8 border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mb-4">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">Strategic Technology Consulting</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We advise organisations on technology strategy, AI implementation, and system architecture. Our consulting engagements help clients navigate the complexities of emerging technology adoption.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• AI Strategy & Roadmapping</li>
                  <li>• System Architecture Design</li>
                  <li>• Digital Transformation Advisory</li>
                  <li>• Technology Due Diligence</li>
                </ul>
              </div>
              <div className="glass-card p-6 md:p-8 border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">Technical Training & Development</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  We deliver training programmes to help teams build skills in AI, data engineering, and modern software development. Our capability-building supports innovation and product development.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• AI & Machine Learning Fundamentals</li>
                  <li>• Modern Software Engineering</li>
                  <li>• Data Engineering & Analytics</li>
                  <li>• Responsible AI Practices</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Our Vision */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <div className="glass-card p-6 md:p-10 border-2 border-primary/20">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                Our Vision
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                We aim to become a trusted partner for organisations seeking to understand and adopt intelligent technologies responsibly. Our vision is to build research and consulting capabilities that create lasting value, advancing applied research while maintaining the highest standards of ethics and governance.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                As an early-stage company, we are focused on building strong foundations: deep technical expertise, meaningful client relationships, and exploratory R&D that will inform future product development. We balance ambition with responsible growth, ensuring our work meets the expectations of enterprise clients, partners, and regulators.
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
                  icon: FlaskConical,
                  title: "Research-Driven",
                  description: "Grounded in rigorous R&D and continuous learning",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Users,
                  title: "Human-Centred",
                  description: "Building systems that augment, not replace, human capability",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  icon: Shield,
                  title: "Responsible AI",
                  description: "Ethical, secure, and aligned with governance frameworks",
                  gradient: "from-yellow-500 to-orange-500"
                },
                {
                  icon: Target,
                  title: "Future-Focused",
                  description: "Building foundations for long-term impact",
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

          {/* Leadership Section */}
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6 md:p-10 border-2 border-primary/10">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                Leadership
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                VizionMinds Technology Group was founded to advance applied AI research and responsible technology development. The founding team brings together expertise in software engineering, AI systems, and enterprise technology consulting.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Our leadership has experience delivering technology projects across the United Kingdom, United States, and Pan-African markets. We maintain a product-led mindset, even as an early-stage research company, ensuring our work is always oriented toward practical application and future commercialisation.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                The company is positioned at the intersection of consulting, R&D, and capability-building. We draw on insights from client engagements to inform our research agenda, while our exploratory work strengthens the depth and credibility of our advisory practice.
              </p>
            </div>
          </div>

          {/* Corporate Information */}
          <div className="max-w-4xl mx-auto mt-12 md:mt-16">
            <div className="glass-card p-6 md:p-10 border-2 border-primary/10">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-6 md:mb-8 text-center">
                Corporate Information
              </h2>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-3">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Registered Entity</p>
                  <p className="text-sm font-semibold text-foreground">VIZIONMINDS LTD</p>
                  <p className="text-xs text-muted-foreground mt-1">England and Wales</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-tertiary flex items-center justify-center mb-3">
                    <Hash className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Company Number</p>
                  <p className="text-sm font-semibold text-foreground">16939575</p>
                  <p className="text-xs text-muted-foreground mt-1">Companies House (UK)</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-tertiary to-primary flex items-center justify-center mb-3">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Registered Office</p>
                  <p className="text-sm font-semibold text-foreground">170 West Road</p>
                  <p className="text-xs text-muted-foreground mt-1">Westcliff-On-Sea, SS0 9DD, England</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  </>
  );
};

export default About;