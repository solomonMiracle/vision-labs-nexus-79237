import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import AboutSection1 from "@/components/ui/about-section-1";
import { Target, Users, Rocket, Cpu, GraduationCap, Stethoscope, Landmark, Leaf, Brain, Shield } from "lucide-react";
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

      {/* About Vizion Minds Technology Group Section */}
      <section className="py-8 md:py-12 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-6 md:p-10 mb-12 md:mb-16">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                About Vizion Minds Technology Group
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Vizion Minds Technology Group is a product-led technology consultancy operating across the United Kingdom and Nigeria. We design, build, and operate in-house software products, platforms, and applied AI systems for businesses, institutions, and emerging markets.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                The group operates through two registered entities: <strong>Vizionminds LTD</strong> (United Kingdom) and <strong>Vision Labs LTD</strong> (Nigeria). This dual-company structure enables us to deliver technology solutions with both global standards and deep regional expertise.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                We balance advisory services with owned technology products. Our consulting practice supports clients through technology strategy, system architecture, and digital transformation. Simultaneously, our innovation and product development teams build proprietary platforms that address real-world challenges in critical sectors.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                This product-led model allows us to bring practical, market-tested solutions to our consulting engagements, while our advisory work informs the direction of our internal R&D.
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
                  title: "In-House Products & Platforms",
                  description: "We design, build, and operate proprietary software products and digital platforms. Our products address real-world challenges in critical sectors and are developed to scale globally while remaining adaptable to local requirements.",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Brain,
                  title: "Applied AI & Intelligent Systems",
                  description: "We develop intelligent systems that leverage applied AI capabilities for automation, decision support, and operational efficiency. Our approach prioritises practical outcomes, responsible deployment, and alignment with regulatory requirements.",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  icon: GraduationCap,
                  title: "Technology Consulting & Advisory",
                  description: "We advise organisations on technology strategy, system architecture, and digital transformation. Our consulting practice bridges the gap between innovation and implementation, ensuring technology investments deliver measurable value.",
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
                Our Vision
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                We aim to be a trusted partner for organisations seeking to adopt intelligent technologies responsibly. Our vision is to build software products and consulting capabilities that create lasting value—supporting economic growth, institutional efficiency, and societal resilience.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                At Vizion Minds Technology Group, we balance commercial innovation with responsible technology development, ensuring our products and services meet the highest standards expected by enterprise clients, partners, and regulators.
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
            <div className="glass-card p-6 md:p-10 border-2 border-primary/10">
              <h2 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent mb-4 md:mb-6 text-center">
                Leadership
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Vizion Minds Technology Group was founded to bridge the gap between innovation and practical deployment of intelligent technologies. The group brings together expertise in software engineering, applied AI, and enterprise technology consulting.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Our leadership team has experience delivering technology projects across the United Kingdom and Nigeria, with a focus on building products that meet enterprise-grade standards while remaining accessible to emerging markets.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                The company is positioned at the intersection of consulting and product development—leveraging insights from client engagements to inform internal R&D, while bringing market-tested solutions to our advisory practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
