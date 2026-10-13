import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Brain, GraduationCap, FlaskConical, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  {
    icon: Brain,
    title: "AI Systems and RF Engineering",
    description:
      "We support AI systems design, RF and sensing engineering, and network resilience research. Engagements connect the measurement problem to agent roles, data flows and evaluation.",
    deliverables: [
      "Engineering problem and feasibility assessment",
      "Agentic system architecture and design",
      "Responsible AI governance frameworks",
      "RF and sensing system design",
    ],
  },
  {
    icon: GraduationCap,
    title: "Capability Building & Enablement",
    description:
      "We design and deliver technical capability programmes that prepare internal teams to operate, extend, and govern modern AI and data systems.",
    deliverables: [
      "Executive and technical workshops",
      "Engineering enablement programmes",
      "Data and AI literacy curricula",
      "Embedded mentorship engagements",
    ],
  },
  {
    icon: FlaskConical,
    title: "Technology R&D Engagements",
    description:
      "We partner on applied research, prototyping, and concept validation for intelligent systems, working alongside enterprise and institutional partners on focused, time-boxed engagements.",
    deliverables: [
      "Applied research collaborations",
      "Prototype design and evaluation",
      "Proof-of-concept builds",
      "Technical white papers and reports",
    ],
  },
];

const Services = () => {
  return (
    <>
      <Helmet>
        <title>AI and RF Engineering Services | VizionMinds</title>
        <meta name="description" content="AI systems consulting, RF engineering, prototype evaluation and capability building for research organisations, industry and public bodies." />
        <link rel="canonical" href="https://www.viziontechnology.com/services" />
        <meta property="og:title" content="AI and RF Engineering Services | VizionMinds" />
        <meta property="og:description" content="AI systems consulting, RF engineering, prototype evaluation and capability building for research organisations, industry and public bodies." />
        <meta property="og:url" content="https://www.viziontechnology.com/services" />
      </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-30">
            <source src="/products-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-6 border-primary/40 text-[11px] tracking-[0.4em] uppercase">
              Services
            </Badge>
            <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
              AI and RF engineering,
              <br />
              research, and capability building.
            </h1>
            <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
              VizionMinds Technology Group works with research organisations, industry and public bodies on autonomous AI, sensing and connectivity. We scope each engagement to a specific engineering question.
            </p>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="py-20 md:py-28 border-t border-border/40">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto space-y-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="grid md:grid-cols-12 gap-8 p-8 md:p-12 border border-border/40 hover:border-primary/40 transition-colors bg-background/40"
              >
                <div className="md:col-span-4 flex flex-col gap-4">
                  <service.icon className="w-10 h-10 text-primary" />
                  <span className="text-[10px] tracking-[0.4em] uppercase text-foreground/75">
                    {String(i + 1).padStart(2, "0")} / Service
                  </span>
                </div>
                <div className="md:col-span-8 space-y-5">
                  <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-foreground/70 leading-relaxed">{service.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 pt-2">
                    {service.deliverables.map((d) => (
                      <li
                        key={d}
                        className="text-sm text-foreground/60 flex items-start gap-2 before:content-['•'] before:text-primary before:font-bold"
                      >
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 border-t border-border/40">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Discuss an engagement
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Tell us about your AI, RF, sensing or network challenge. We can help shape an engineering engagement, research collaboration or capability programme.
            </p>
            <Button asChild size="lg" className="rounded-none px-10 py-6 text-[11px] tracking-[0.4em] uppercase">
              <Link to="/contact">
                Start a Conversation <ArrowRight className="ml-3 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  </>
  );
};

export default Services;
