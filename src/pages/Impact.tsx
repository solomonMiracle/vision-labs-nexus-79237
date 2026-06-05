import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CardStack } from "@/components/ui/card-stack";
import { Users, Building2, GraduationCap, Heart, Sparkles, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import bgVision4 from "@/assets/bg-vision-4.jpg";

const Impact = () => {
  const stats = [
    { icon: Users, value: "50K+", label: "Active Users", gradient: "from-blue-500 to-cyan-500" },
    { icon: Building2, value: "200+", label: "Institutions", gradient: "from-purple-500 to-pink-500" },
    { icon: GraduationCap, value: "1M+", label: "Students Reached", gradient: "from-green-500 to-emerald-500" },
    { icon: Heart, value: "500K+", label: "Patients Served", gradient: "from-red-500 to-orange-500" },
  ];

  return (
    <>
      <Helmet>
        <title>Our Impact | VizionMinds</title>
        <meta name="description" content="Transforming lives through innovative solutions across education, healthcare, and financial services in Africa and beyond." />
        <link rel="canonical" href="https://www.viziontechnology.com/impact" />
        <meta property="og:title" content="Our Impact | VizionMinds" />
        <meta property="og:description" content="Transforming lives through innovative solutions across education, healthcare, and financial services in Africa and beyond." />
        <meta property="og:url" content="https://www.viziontechnology.com/impact" />
      </Helmet>
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden pt-20 pb-12 px-4">
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          >
            <source src="/impact-hero-video.mp4" type="video/mp4" />
          </video>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background z-0" />
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-lg mx-auto text-center space-y-4 md:space-y-6">
            <Badge variant="secondary" className="px-3 md:px-4 py-1.5 text-xs md:text-sm bg-primary/10 text-primary border-primary/20 font-display">
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 mr-2 inline" />
              Our Impact
            </Badge>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold px-4">
              Our Impact —{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                Making a Difference
              </span>
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4 font-light">
              Transforming lives through innovative solutions across Africa and beyond
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full group">
              <Link to="/products" className="flex items-center gap-2">
                See Our Projects
                <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 relative">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card p-6 md:p-8 text-center hover:shadow-lg transition-all duration-300 group border border-border/50">
                <div className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <p className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground font-medium">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-12 md:py-16 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-display text-2xl md:text-4xl font-bold mb-3 md:mb-4 px-4">
              Our <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">Impact Areas</span>
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-4">
              Creating measurable change across key sectors
            </p>
          </div>

          <div className="flex justify-center items-center py-12">
            <CardStack
              items={[
                {
                  id: 1,
                  name: "Education Transformation",
                  designation: "1M+ Students Reached",
                  content: (
                    <div className="space-y-3">
                      <p className="text-sm">Empowering students and educators with AI-powered learning platforms that adapt to individual needs.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-primary/10 rounded-full text-xs">1M+ Students</span>
                        <span className="px-3 py-1 bg-primary/10 rounded-full text-xs">200+ Schools</span>
                        <span className="px-3 py-1 bg-primary/10 rounded-full text-xs">95% Satisfaction</span>
                      </div>
                    </div>
                  ),
                  image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80"
                },
                {
                  id: 2,
                  name: "Healthcare Innovation",
                  designation: "500K+ Patients Served",
                  content: (
                    <div className="space-y-3">
                      <p className="text-sm">Revolutionizing patient care through intelligent diagnostic tools and predictive health analytics.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-secondary/10 rounded-full text-xs">500K+ Patients</span>
                        <span className="px-3 py-1 bg-secondary/10 rounded-full text-xs">100+ Clinics</span>
                        <span className="px-3 py-1 bg-secondary/10 rounded-full text-xs">98% Accuracy</span>
                      </div>
                    </div>
                  ),
                  image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
                },
                {
                  id: 3,
                  name: "Financial Inclusion",
                  designation: "50K+ Active Users",
                  content: (
                    <div className="space-y-3">
                      <p className="text-sm">Blockchain-powered financial services for underserved communities across Africa.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-tertiary/10 rounded-full text-xs">50K+ Users</span>
                        <span className="px-3 py-1 bg-tertiary/10 rounded-full text-xs">15 Countries</span>
                        <span className="px-3 py-1 bg-tertiary/10 rounded-full text-xs">$10M+ Processed</span>
                      </div>
                    </div>
                  ),
                  image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80"
                }
              ]}
              offset={10}
              scaleFactor={0.06}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <Card className="glass-card p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-border/50 group">
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Transform Your Organization
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-6 flex-grow">
                  Partner with us to bring cutting-edge AI solutions to your institution and create lasting impact in your community.
                </p>
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 rounded-full">
                  <Link to="/contact" className="flex items-center justify-center gap-2">
                    Get Started
                    <Globe className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </Card>

            <Card className="glass-card p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-border/50 group">
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Join the Revolution
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-6 flex-grow">
                  Discover how our innovative solutions are transforming education, healthcare, and financial services across Africa.
                </p>
                  <Button size="lg" variant="outline" className="w-full rounded-full group-hover:bg-primary/10">
                    <Link to="/about" className="flex items-center justify-center gap-2">
                      Learn About Vizion Minds
                      <Users className="w-4 h-4" />
                    </Link>
                  </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  </>
  );
};

export default Impact;
