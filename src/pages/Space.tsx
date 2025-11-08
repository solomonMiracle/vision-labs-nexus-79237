import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import { motion } from "framer-motion";
import { MusicProvider } from "@/contexts/MusicContext";
import {
  IconSatellite,
  IconWorld,
  IconDatabase,
  IconMapPin,
  IconChartLine,
  IconRadar,
} from "@tabler/icons-react";

const Space = () => {
  return (
    <MusicProvider musicSrc="/space-bg-music.mp3">
      <div className="min-h-screen bg-background">
        <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/space-hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-sm font-medium text-primary">Geospatial Intelligence</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
              Space-Based AI Analytics
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Harness the power of satellite technology and artificial intelligence to unlock insights from space. 
              Monitor, analyze, and report on Earth's dynamic changes in real-time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid with Hover Effects */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 mb-8">
          <h2 className="text-3xl md:text-5xl tracking-tighter font-regular text-center mb-4">
            Platform Capabilities
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-center leading-relaxed tracking-tight text-muted-foreground">
            Comprehensive geospatial intelligence powered by cutting-edge AI technology and satellite data processing
          </p>
        </div>
        <FeaturesSectionWithHoverEffects 
          features={[
            {
              title: "Satellite Data Collection",
              description: "Real-time data acquisition from multiple satellite sources for comprehensive Earth observation",
              icon: <IconSatellite />
            },
            {
              title: "Global Coverage",
              description: "Worldwide geospatial intelligence with high-resolution imaging and analytics",
              icon: <IconWorld />
            },
            {
              title: "AI-Powered Analysis",
              description: "Advanced machine learning algorithms for pattern recognition and predictive insights",
              icon: <IconDatabase />
            },
            {
              title: "Location Intelligence",
              description: "Precise geolocation tracking and spatial analysis for strategic decision-making",
              icon: <IconMapPin />
            },
            {
              title: "Data Reporting",
              description: "Automated reporting systems with customizable dashboards and visualizations",
              icon: <IconChartLine />
            },
            {
              title: "Change Detection",
              description: "Monitor environmental changes, urban development, and infrastructure evolution",
              icon: <IconRadar />
            },
            {
              title: "Real-time Monitoring",
              description: "Continuous surveillance and instant alerts for critical events and changes",
              icon: <IconSatellite />
            },
            {
              title: "Predictive Analytics",
              description: "Forecast future trends and patterns using advanced AI algorithms",
              icon: <IconChartLine />
            }
          ]}
        />
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl border border-border/50 bg-gradient-to-br from-primary/5 via-background to-background p-12 md:p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
                Ready to Transform Your Insights?
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                Join the future of geospatial intelligence with our satellite-powered AI platform
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors"
              >
                Request Access
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

        <Footer />
      </div>
    </MusicProvider>
  );
};

export default Space;
