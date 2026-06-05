import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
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

  const meta = [
    {
      label: "Registered Office",
      primary: "VIZIONMINDS LTD",
      secondary: "170 West Road, Westcliff-On-Sea, SS0 9DD, England",
    },
    {
      label: "Telephone",
      primary: "(+44) 7438 807293",
      secondary: "Monday to Friday, 09:00 – 18:00 GMT",
    },
    {
      label: "Operating Regions",
      primary: "United Kingdom · United States · Pan-Africa",
      secondary: "Engagements across regulated markets",
    },
    {
      label: "Response",
      primary: "Within 24 hours",
      secondary: "Messages routed directly to leadership",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact | VizionMinds Technology Group</title>
        <meta name="description" content="Speak with VizionMinds about applied AI consulting, capability-building, and research engagements." />
        <link rel="canonical" href="https://www.viziontechnology.com/contact" />
        <meta property="og:title" content="Contact | VizionMinds Technology Group" />
        <meta property="og:description" content="Speak with VizionMinds about applied AI consulting, capability-building, and research engagements." />
        <meta property="og:url" content="https://www.viziontechnology.com/contact" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navigation />

        {/* HERO */}
        <section className="relative border-b border-border/40">
          <div className="container mx-auto px-6 lg:px-10 pt-32 pb-12 lg:pt-40 lg:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-5xl"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                Contact — Direct line to the team
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
                Start a conversation
                <span className="block text-primary">about your next system.</span>
              </h1>
              <p className="mt-8 text-base lg:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Whether you're scoping an applied AI engagement, a research collaboration, or a capability-building programme — your message goes straight to our leadership team.
              </p>
            </motion.div>
          </div>
        </section>

        {/* MAIN */}
        <section className="container mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto">
            {/* LEFT — meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-10"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                  01 — Where we are
                </p>
                <p className="text-lg leading-relaxed text-foreground/90">
                  We operate from the United Kingdom and serve clients across the US and Pan-African markets. Every enquiry is read by a senior team member.
                </p>
              </div>

              <div className="border-t border-border/50">
                {meta.map((m) => (
                  <div key={m.label} className="grid grid-cols-12 gap-4 py-5 border-b border-border/50">
                    <p className="col-span-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground pt-1">
                      {m.label}
                    </p>
                    <div className="col-span-8">
                      <p className="font-display text-base font-medium leading-snug">{m.primary}</p>
                      <p className="text-xs text-muted-foreground mt-1">{m.secondary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <div className="border border-border/60 bg-card/30 backdrop-blur-sm p-6 sm:p-8 lg:p-10">
                <div className="flex items-baseline justify-between mb-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    02 — Send a message
                  </p>
                  <p className="font-mono text-[10px] text-muted-foreground">Required *</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="h-11 rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-11 rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="company" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Organisation
                      </Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="h-11 rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Subject *
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="h-11 rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <Label htmlFor="message" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="rounded-none bg-transparent border-0 border-b border-border/60 focus-visible:border-primary focus-visible:ring-0 px-0 resize-none"
                    />
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="group h-12 px-8 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
                    >
                      {submitting ? "Sending…" : "Send message"}
                      <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Button>
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Your message is delivered securely to our leadership team.
                    </p>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Contact;
