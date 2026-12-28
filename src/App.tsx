import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { SiteMotion } from "@/components/ui/site-motion";
import { CookieBanner } from "@/components/ui/cookie-banner";
import Index from "./pages/Index";
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Research = lazy(() => import("./pages/Research"));
const Impact = lazy(() => import("./pages/Impact"));
const Contact = lazy(() => import("./pages/Contact"));
const Minds = lazy(() => import("./pages/Minds"));
const LabsDashboard = lazy(() => import("./pages/LabsDashboard"));
const Platforms = lazy(() => import("./pages/Platforms"));
const AnalyticalIntelligence = lazy(() => import("./pages/platforms/AnalyticalIntelligence"));
const SpaceIntelligence = lazy(() => import("./pages/platforms/SpaceIntelligence"));
const DigitalTwin = lazy(() => import("./pages/platforms/DigitalTwin"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CarbonReductionPlan = lazy(() => import("./pages/CarbonReductionPlan"));

const queryClient = new QueryClient();

function RouteScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if(hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant", block:"start" });
      else window.scrollTo({top:0,behavior:"instant"});
    });
    return () => cancelAnimationFrame(id);
  }, [pathname,hash]);
  return null;
}
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CookieBanner />
        <SiteMotion />
        <Suspense fallback={<div role="status" className="min-h-screen bg-background flex items-center justify-center text-foreground/70">Loading…</div>}>
        <RouteScroll />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/platforms" element={<Platforms />} />
          <Route path="/platforms/analytical-intelligence" element={<AnalyticalIntelligence />} />
          <Route path="/platforms/space-intelligence" element={<SpaceIntelligence />} />
          <Route path="/platforms/digital-twin" element={<DigitalTwin />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/cookie-policy" element={<Navigate to="/cookies" replace />} />
          <Route path="/research" element={<Research />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/carbon-reduction-plan" element={<CarbonReductionPlan />} />
          <Route path="/minds" element={<Minds />} />
          <Route path="/labs/dashboard" element={<LabsDashboard />} />
          {/* Legacy redirects */}
          <Route path="/products" element={<Navigate to="/services" replace />} />
          <Route path="/space" element={<Navigate to="/platforms/space-intelligence" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
