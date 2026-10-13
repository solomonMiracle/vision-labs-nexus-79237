import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Brain, GraduationCap, FlaskConical, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  { icon: Brain, title: "Agentic and multi-agent AI", description: "Teams of specialised agents diagnose problems, plan responses and act within clear limits. Causal reasoning helps explain why something happened so people can check the decision.", deliverables: ["Network operations and decision-support agents", "Multi-agent orchestration with LangGraph and LangChain", "Causal inference and retrieval-augmented generation", "Human approval points, audit trails and evaluation"] },
  { icon: FlaskConical, title: "RF, radar and sensing", description: "Radio-frequency and radar engineering for through-material imaging and non-destructive testing. We investigate low-power sensor nodes that harvest energy from vibration and water flow.", deliverables: ["Radar imaging and NDT development", "RF front-end design", "Radar signal processing and AI reconstruction", "Piezoelectric and pico-hydro energy harvesting"] },
  { icon: Brain, title: "Next-generation networks", description: "Research into multi-agent causal reasoning for fault diagnosis and coordinated recovery across Open RAN, private 5G and cloud-native networks. Our 6G work is a research direction, not a deployed network offer.", deliverables: ["Autonomous network resilience research", "Private network architecture", "O-RAN interfaces and xApps", "Network digital twins"] },
  { icon: FlaskConical, title: "Digital twins and IoT", description: "Sensor-fed digital representations of materials, assets and environments. Agents use these models to explore decisions before they are made physically.", deliverables: ["Materials and agricultural modelling", "Physics-informed and data-driven models", "Predictive analytics", "Scenario simulation"] },
  { icon: Brain, title: "Computer vision", description: "Applied engineering in optical, thermal and X-ray imagery, with analysis close to the camera where appropriate.", deliverables: ["Detection, classification and measurement", "Automated inspection", "Anomaly detection", "Robotic guidance"] },
  { icon: GraduationCap, title: "Wearable technology", description: "Applied engineering that brings flexible materials, sensors and radio-frequency design into systems worn in the field.", deliverables: ["Flexible sensors", "Textile antennas", "Low-power wireless links", "Worker safety and monitoring research"] },
  { icon: FlaskConical, title: "Robotic engineering", description: "Applied engineering for inspection and intervention in confined or hazardous environments, combining mechanical design, embedded control and AI perception.", deliverables: ["Vision-guided inspection", "Micro-robotic platform research", "Embedded control", "Perception and system integration"] }
];

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Capabilities · VizionMinds</title>
        <meta name="description" content="Multi-agent AI, RF and radar sensing, Open RAN and 5G resilience and digital twins, applied through computer vision, wearables and robotics." />
        <link rel="canonical" href="https://www.viziontechnology.com/services" />
        <meta property="og:title" content="Capabilities · VizionMinds" />
        <meta property="og:description" content="Multi-agent AI, RF and radar sensing, Open RAN and 5G resilience and digital twins, applied through computer vision, wearables and robotics." />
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
              Capabilities
            </Badge>
            <h1 className="font-display font-bold tracking-tight leading-[0.95] text-5xl md:text-7xl mb-8">
              One core technology,
              <br />
              applied where it matters.
            </h1>
            <p className="text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed font-light">
              Intelligent systems often fail at the joins: between the sensor and the network, or between the model and the machine. Our multi-agent AI is designed to manage those joins. Four core areas are supported by three applied engineering disciplines.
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
                    {String(i + 1).padStart(2, "0")} / Capability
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
              Partner with us on a bid
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              We join research consortia and industry pilots as an AI systems and RF engineering partner. Contact us early to shape work packages in connectivity, sensing, robotics, energy or digital twins.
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
