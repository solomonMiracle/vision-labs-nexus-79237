import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: new URLSearchParams(window.location.search).has("workshop") ? "Digital twin workshop pilot" : "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("send-contact-message", { body: formData });
      if (error) throw error;
      toast.success("Thank you for your message. We'll respond shortly.");
      setFormData({ name: "", email: "", company: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Could not send your message. Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const directory = [
    { label: "Registered Office", primary: "170 West Road", secondary: "Westcliff-On-Sea, SS0 9DD, England" },
    { label: "Telephone", primary: "(+44) 7438 807293", secondary: "United Kingdom" },
    { label: "Companies House", primary: "16939575", secondary: "VIZIONMINDS LTD · England & Wales" },
    { label: "Operating Regions", primary: "United Kingdom · United States · Pan-Africa", secondary: "UK and Nigerian group entities" },
  ];

  return (
    <>
      <Helmet>
        <title>Contact VizionMinds</title>
        <meta name="description" content="Talk to us about R&D partnerships, consortium bids and pilots in autonomous AI, sensing and connectivity." />
        <link rel="canonical" href="https://www.viziontechnology.com/contact" />
        <meta property="og:title" content="Contact VizionMinds" />
        <meta property="og:description" content="Talk to us about R&D partnerships, consortium bids and pilots in autonomous AI, sensing and connectivity." />
        <meta property="og:url" content="https://www.viziontechnology.com/contact" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
      <CinematicJourney showRail={false} continuous>

        {/* HERO — oversized editorial */}
        <section className="relative overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 z-0">
            <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-20">
              <source src="/about-bg-video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/90 to-background" />
          </div>

          <div className="container mx-auto px-6 lg:px-10 pt-32 pb-16 lg:pt-44 lg:pb-24 relative z-10">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Contact
                  </span>
                  <span className="h-px w-16 bg-border" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
                    Direct to leadership
                  </span>
                </div>

                <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl xl:text-9xl font-semibold leading-[0.95] tracking-tight">
                  Bring us a
                  <br />
                  <span className="text-primary italic font-light">hard problem.</span>
                </h1>

                <p className="mt-10 text-base lg:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                  We work with research organisations, industry and public bodies on R&D, consortium bids and technology pilots. Tell us what you are trying to solve and we will reply within two working days.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* DIRECTORY STRIP */}
        <CinematicScene id="page-scene-1" image="/cinematic-chip.webp" side="right"><div className="marketing-scene-inner"><section className="border-b border-border/40 bg-muted/10">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border/50">
                {directory.map((d, i) => (
                  <motion.div
                    key={d.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="bg-background py-8 px-6 lg:py-10 lg:px-8"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                      {String(i + 1).padStart(2, "0")} — {d.label}
                    </p>
                    <p className="font-display text-base lg:text-lg font-medium leading-snug">{d.primary}</p>
                    <p className="text-xs text-muted-foreground mt-1.5">{d.secondary}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section></div></CinematicScene>

        {/* FORM */}
        <CinematicScene id="page-scene-2" image="/cinematic-software.webp" side="left"><div className="marketing-scene-inner"><section className="container mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-4 lg:sticky lg:top-28"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                  Section 02 — Brief
                </p>
                <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.05] mb-6">
                  Share the shape of the problem.
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A short outline is enough. Include the system, engineering challenge, timeline and the question you are trying to answer.
                </p>
              </motion.aside>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-8"
              >
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        01 — Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="h-12 rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0 text-base"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        02 — Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-12 rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0 text-base"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="company" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        03 — Organisation
                      </Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="h-12 rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0 text-base"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="subject" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        04 · Enquiry type *
                      </Label>
                      <Select name="subject" value={formData.subject} onValueChange={(subject) => setFormData((prev) => ({ ...prev, subject }))} required>
                        <SelectTrigger id="subject" className="h-12 rounded-none bg-transparent border-0 border-b border-border/60 focus:border-primary focus:ring-0 px-0 text-base">
                          <SelectValue placeholder="Select an enquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {["Agentic and multi-agent AI", "RF, radar and sensing", "Computer vision", "Wearable technology", "6G, Open RAN and private 5G", "Digital twins and IoT", "Digital twin workshop pilot", "Robotic engineering", "Consortium or grant partnership", "Other"].map((option) => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      05 — Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={7}
                      placeholder="Your engineering challenge, partnership proposal or enquiry…"
                      className="rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0 resize-none text-base placeholder:text-muted-foreground/50"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground max-w-xs">
                      Enquiries and beta feedback. Response within two working days.
                    </p>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="group h-12 px-8 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-medium self-start sm:self-auto"
                    >
                      {submitting ? "Sending…" : "Send message"}
                      <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </section></div></CinematicScene>

        <CinematicScene id="page-connect" image="/cinematic-factory.webp" footer><Footer /></CinematicScene>
      </CinematicJourney>
      </div>
    </>
  );
};

export default Contact;
