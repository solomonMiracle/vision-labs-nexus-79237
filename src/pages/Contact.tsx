import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Send, MessageSquare, Clock, Globe, Building2 } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { motion } from "framer-motion";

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
      const { error } = await supabase.functions.invoke("send-contact-message", {
        body: formData,
      });
      if (error) throw error;
      toast.success("Thank you for your message! We'll get back to you soon.");
      setFormData({ name: "", email: "", company: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Could not send your message. Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactCards = [
    {
      icon: Building2,
      title: "Registered Office",
      value: "VIZIONMINDS LTD",
      description: "170 West Road, Westcliff-On-Sea, SS0 9DD, England",
      gradient: "from-primary to-secondary"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+44 (0) 123 456 7890",
      description: "Mon-Fri from 9am to 6pm",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: MapPin,
      title: "Offices",
      value: "UK · US · Nigeria",
      description: "Operating across global markets",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      icon: Clock,
      title: "Response Time",
      value: "Within 24 hours",
      description: "We prioritise your enquiries",
      gradient: "from-amber-500 to-orange-500"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | VizionMinds</title>
        <meta name="description" content="Partner with VizionMinds to build intelligent systems that drive real impact. Get in touch for AI consulting and R&D." />
        <link rel="canonical" href="https://www.viziontechnology.com/contact" />
        <meta property="og:title" content="Contact Us | VizionMinds" />
        <meta property="og:description" content="Partner with VizionMinds to build intelligent systems that drive real impact. Get in touch for AI consulting and R&D." />
        <meta property="og:url" content="https://www.viziontechnology.com/contact" />
      </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section - Full Width Split Design */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--primary)/0.15)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(var(--secondary)/0.1)_0%,_transparent_50%)]" />
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-4rem)] py-12">
            
            {/* Left Side - Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Let's Connect</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Contact Us. Ready to{" "}
                  <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                    Move
                  </span>
                  <br />
                  Your Vision Forward?
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-lg">
                  Partner with us to build intelligent systems that drive real impact. 
                  Our team is ready to discuss your next project.
                </p>
              </div>

              {/* Contact Cards Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {contactCards.map((card, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                  >
                    <Card className="glass-card p-4 border border-border/50 hover:border-primary/30 transition-all duration-300 group">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          <card.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">{card.title}</p>
                          <p className="font-semibold text-sm truncate">{card.value}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{card.description}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 pt-4">
                <span className="text-sm text-muted-foreground">Connect with us:</span>
                <div className="flex gap-2">
                  {[
                    { icon: Linkedin, href: "#", label: "LinkedIn" },
                    { icon: Twitter, href: "#", label: "Twitter" },
                    { icon: Github, href: "#", label: "GitHub" }
                  ].map((social, i) => (
                    <a 
                      key={i} 
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-lg glass-card flex items-center justify-center hover:bg-primary/10 hover:border-primary/40 transition-all border border-border/50"
                    >
                      <social.icon className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Side - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="glass-card p-6 md:p-8 border border-border/50 relative overflow-hidden">
                {/* Form Decorative Element */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
                
                <div className="relative">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold">Send a Message</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Fill out the form below and we'll get back to you shortly.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm font-medium">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="h-11 bg-background/50 border-border/50 focus:border-primary/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="h-11 bg-background/50 border-border/50 focus:border-primary/50"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-medium">Company</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Company"
                          className="h-11 bg-background/50 border-border/50 focus:border-primary/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-sm font-medium">
                          Subject <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="How can we help?"
                          required
                          className="h-11 bg-background/50 border-border/50 focus:border-primary/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium">
                        Message <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or inquiry..."
                        rows={5}
                        required
                        className="resize-none bg-background/50 border-border/50 focus:border-primary/50"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg"
                      disabled={submitting}
                      className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-primary/25"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {submitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  </>
  );
};

export default Contact;