import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { VoiceAgent } from "@/components/VoiceAgent";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { MusicProvider } from "@/contexts/MusicContext";

const MindsContent = () => {
  const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <>
      <Helmet>
        <title>Minds AI | VizionMinds</title>
        <meta name="description" content="Experience Cael, your AI companion powered by advanced voice technology. Think beyond limits with VizionMinds." />
        <link rel="canonical" href="https://www.viziontechnology.com/minds" />
        <meta property="og:title" content="Minds AI | VizionMinds" />
        <meta property="og:description" content="Experience Cael, your AI companion powered by advanced voice technology. Think beyond limits with VizionMinds." />
        <meta property="og:url" content="https://www.viziontechnology.com/minds" />
              <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Minds AI | VizionMinds" />
        <meta name="twitter:description" content="Experience Cael, your AI companion powered by advanced voice technology. Think beyond limits with VizionMinds." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Video Background */}
        <video
          autoPlay={!reducedMotion}
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/minds-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={false}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-sm font-medium text-primary">AI-Powered Intelligence</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
              Minds
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Experience Cael - Your AI companion that thinks, learns, and converses. 
              Powered by advanced voice technology to help you think beyond limits.
            </p>
          </motion.div>
        </div>
      </section>


      {/* Combined Voice Agent and Video Background Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
        {/* Video Background */}
        <video
          autoPlay={!reducedMotion}
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/minds-section-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        {/* Card Overlapping Video */}
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={false}
            className="relative rounded-3xl border border-white/10 bg-black/20 backdrop-blur-xl p-3 sm:p-8 md:p-12 overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
            <div className="relative z-10">
              <VoiceAgent onSpeakingChange={setIsAgentSpeaking} />
            </div>
          </motion.div>
        </div>
      </section>


      <Footer />
    </div>
  </>
  );
};

const Minds = () => {
  return (
    <MusicProvider musicSrc="/minds-bg-music-new.mp3">
      <MindsContent />
    </MusicProvider>
  );
};

export default Minds;
