import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CookieBanner } from "@/components/ui/cookie-banner";
import Index from "./pages/Index";
import Services from "./pages/Services";
import About from "./pages/About";
import Impact from "./pages/Impact";
import Contact from "./pages/Contact";
import Minds from "./pages/Minds";
import LabsDashboard from "./pages/LabsDashboard";
import Platforms from "./pages/Platforms";
import Technology from "./pages/Technology";
import Research from "./pages/Research";
import Partnerships from "./pages/Partnerships";
import AnalyticalIntelligence from "./pages/platforms/AnalyticalIntelligence";
import SpaceIntelligence from "./pages/platforms/SpaceIntelligence";
import DigitalTwin from "./pages/platforms/DigitalTwin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <CookieBanner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/research" element={<Research />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/platforms" element={<Platforms />} />
          <Route path="/platforms/analytical-intelligence" element={<AnalyticalIntelligence />} />
          <Route path="/platforms/space-intelligence" element={<SpaceIntelligence />} />
          <Route path="/platforms/digital-twin" element={<DigitalTwin />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/minds" element={<Minds />} />
          <Route path="/labs/dashboard" element={<LabsDashboard />} />
          {/* Legacy redirects */}
          <Route path="/products" element={<Navigate to="/services" replace />} />
          <Route path="/space" element={<Navigate to="/platforms/space-intelligence" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
