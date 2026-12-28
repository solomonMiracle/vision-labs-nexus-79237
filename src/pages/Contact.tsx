import { MotionRouteHero } from "@/components/ui/motion-route-hero";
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
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";
import { ENGINEERING_REQUEST_SUBJECT } from "@/lib/engineering-beta";

const configured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY &&
  !String(import.meta.env.VITE_SUPABASE_URL).includes("preview.invalid") &&
  String(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) !== "preview-only");

const Contact = () => {
  const enquiry = new URLSearchParams(window.location.search);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: enquiry.has("engineering-beta") ? ENGINEERING_REQUEST_SUBJECT : enquiry.has("workshop") ? "Digital twin workshop pilot" : "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [draft, setDraft] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) {
      const body = ["Name: " + formData.name, "Email: " + formData.email, "Organisation: " + (formData.company || "Not specified"), "", formData.message].join("\n");
      setDraft("mailto:miracle.agholor@viziontechnology.com?subject=" + encodeURIComponent(formData.subject) + "&body=" + encodeURIComponent(body));
      return;
    }
    setSubmitting(true);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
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
    setDraft("");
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
              <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact VizionMinds" />
        <meta name="twitter:description" content="Talk to us about R&D partnerships, consortium bids and pilots in autonomous AI, sensing and connectivity." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
      <CinematicJourney showRail={false} continuous>

        {/* HERO — oversized editorial */}
        <MotionRouteHero eyebrow="Contact · Direct to leadership" title="Bring us a" accent="hard problem." description="We work with research organisations, industry and public bodies on R&D, consortium bids and technology pilots. Tell us what you are trying to solve." image="/cinematic-software.webp" label="Technology concept visualisation" actions={[{label:"Explore contact options",href:"#page-scene-1"}]}/>

        {/* DIRECTORY STRIP */}
        <CinematicScene id="page-scene-1" image="/cinematic-chip.webp" side="right"><div className="marketing-scene-inner"><section className="border-b border-border/40 bg-muted/10">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border/50">
                {directory.map((d, i) => (
                  <motion.div
                    key={d.label}
                    initial={false}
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
                initial={false}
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
                initial={false}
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
                      <Select name="subject" value={formData.subject} onValueChange={(subject) => { setDraft(""); setFormData((prev) => ({ ...prev, subject })); }} required>
                        <SelectTrigger id="subject" className="h-12 rounded-none bg-transparent border-0 border-b border-border/60 focus:border-primary focus:ring-0 px-0 text-base">
                          <SelectValue placeholder="Select an enquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {["Agentic and multi-agent AI", "RF, radar and sensing", "Computer vision", "Wearable technology", "6G, Open RAN and private 5G", "Digital twins and IoT", "Digital twin workshop pilot", ENGINEERING_REQUEST_SUBJECT, "Robotic engineering", "Consortium or grant partnership", "Other"].map((option) => (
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
                      {configured ? "Enquiries and beta feedback. Response within two working days." : "Prepare an email draft to review and send. Nothing is sent automatically."}
                    </p>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="group h-12 px-8 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-medium self-start sm:self-auto"
                    >
                      {submitting ? "Sending…" : configured ? "Send message" : "Prepare email"}
                      <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Button>
                  </div>
                  {draft && <div role="status" className="border border-border p-4"><p className="mb-3">Your message is ready. Open your email app to review and send it.</p><a className="underline text-primary" href={draft}>Open email draft</a></div>}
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
