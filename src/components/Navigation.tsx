import { Link, useLocation } from "react-router-dom";
import { Menu, X, Volume2, VolumeX, ChevronUp, ChevronDown, ArrowUpRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useMusic } from "@/contexts/MusicContext";

import gsap from "gsap";

const BrandMark = () => (
  <div className="flex items-center gap-3">
    <div className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-primary text-primary-foreground rounded-sm shadow-[0_0_24px_-6px_hsl(var(--primary)/0.6)]">
      <span className="font-display text-xl md:text-2xl font-bold leading-none italic">V</span>
    </div>
    <div className="leading-none">
      <div className="font-display text-[15px] md:text-base font-semibold tracking-tight text-foreground">
        VizionMinds
      </div>
      <div className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-1">
        Technology Group
      </div>
    </div>
  </div>
);

interface NavLink {
  name: string;
  path?: string;
  children?: { name: string; path: string; description?: string }[];
}

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showVolumeControl, setShowVolumeControl] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();
  const music = useMusic();

  const isActive = (path: string) => location.pathname === path;
  const isParentActive = (children?: { path: string }[]) =>
    children?.some((c) => location.pathname.startsWith(c.path)) ?? false;

  const navLinks: NavLink[] = [
    { name: "Home", path: "/" },
    {
      name: "Platforms",
      children: [
        { name: "All Platforms", path: "/platforms", description: "Overview of platforms in development" },
        { name: "Xotic Matter (Beta)", path: "https://xotic-matter.vercel.app/", description: "Research studio — now open for testing" },
        { name: "Analytical Intelligence", path: "/platforms/analytical-intelligence", description: "Enterprise analytical platform" },
        { name: "Space Intelligence", path: "/platforms/space-intelligence", description: "Geospatial & Earth observation" },
        { name: "Digital Twin", path: "/platforms/digital-twin", description: "Operational system mirrors" },
      ],
    },
    { name: "Services", path: "/services" },
    { name: "Impact", path: "/impact" },
    {
      name: "Company",
      children: [
        { name: "About", path: "/about", description: "Group overview & leadership" },
        { name: "Contact", path: "/contact", description: "Get in touch" },
      ],
    },
  ];

  const navIndex = ["01", "02", "03", "04", "05"];

  const openDrop = (name: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setOpenDropdown(name);
  };
  const closeDrop = () => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    dropdownTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  useEffect(() => {
    const nav = document.querySelector('nav');
    let lastScroll = 0;
    
    const handleScroll = () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll <= 0) {
        gsap.to(nav, { y: 0, duration: 0.3, ease: "power2.out" });
      } else if (currentScroll > lastScroll && currentScroll > 100) {
        gsap.to(nav, { y: -100, duration: 0.3, ease: "power2.out" });
      } else {
        gsap.to(nav, { y: 0, duration: 0.3, ease: "power2.out" });
      }
      lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-stretch h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center px-5 lg:px-7 border-r border-border/20 shrink-0 group">
              <BrandMark />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-1 items-stretch overflow-x-auto">
              {navLinks.map((link, i) => {
                if (link.children) {
                  const active = isParentActive(link.children);
                  return (
                    <div
                      key={link.name}
                      className="relative border-r border-border/20 flex items-stretch"
                      onMouseEnter={() => openDrop(link.name)}
                      onMouseLeave={closeDrop}
                    >
                      <button
                        className={`flex items-center px-5 group transition-colors ${
                          active ? "text-primary" : "text-foreground/60 hover:text-foreground"
                        }`}
                      >
                        <span className="text-[10px] font-mono mr-2 text-primary/40 group-hover:text-primary transition-colors">
                          {navIndex[i]}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                          {link.name}
                        </span>
                        <ChevronDown className="ml-2 w-3 h-3 text-foreground/20 group-hover:text-foreground transition-colors" />
                      </button>
                      <AnimatePresence>
                        {openDropdown === link.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.15 }}
                            className="absolute left-0 top-full pt-2 w-72 z-50"
                          >
                            <div className="bg-background/95 backdrop-blur-md border border-border/60 rounded-lg shadow-2xl overflow-hidden">
                              {link.children.map((child) => {
                                const isExternal = child.path.startsWith("http");
                                const content = (
                                  <>
                                    <div className="text-sm font-medium text-foreground flex items-center gap-2">
                                      {child.name}
                                      {isExternal && <ArrowUpRight className="w-3 h-3 text-primary" />}
                                    </div>
                                    {child.description && (
                                      <div className="text-xs text-muted-foreground mt-0.5">{child.description}</div>
                                    )}
                                  </>
                                );
                                const cls = "block px-4 py-3 hover:bg-primary/5 border-b border-border/30 last:border-b-0 transition-colors";
                                return isExternal ? (
                                  <a key={child.path} href={child.path} target="_blank" rel="noopener noreferrer" onClick={() => setOpenDropdown(null)} className={cls}>
                                    {content}
                                  </a>
                                ) : (
                                  <Link key={child.path} to={child.path} onClick={() => setOpenDropdown(null)} className={cls}>
                                    {content}
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.path}
                    to={link.path!}
                    className={`flex items-center px-5 border-r border-border/20 group transition-colors ${
                      isActive(link.path!)
                        ? "text-primary"
                        : "text-foreground/60 hover:text-foreground hover:bg-foreground/[0.02]"
                    }`}
                  >
                    <span className="text-[10px] font-mono mr-2 text-primary/40 group-hover:text-primary transition-colors">
                      {navIndex[i]}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                      {link.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Music Control & CTA Button - Desktop */}
            <div className="hidden lg:flex items-center gap-3 ml-auto px-6">
              {music && (
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowVolumeControl(!showVolumeControl)}
                    className="text-foreground/40 hover:text-foreground"
                    aria-label={music.isPlaying ? "Mute background music" : "Play background music"}
                  >
                    {music.isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </Button>
                  
                  {showVolumeControl && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute right-0 top-full mt-2 bg-background/95 backdrop-blur-md border border-border/50 rounded-lg p-3 shadow-lg z-50 min-w-[120px]"
                    >
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={music.togglePlay}
                          className="w-full justify-start text-xs"
                        >
                          {music.isPlaying ? 'Pause' : 'Play'}
                        </Button>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={music.decreaseVolume}
                            className="p-1 h-auto"
                            aria-label="Decrease volume"
                          >
                            <ChevronDown className="w-3 h-3" />
                          </Button>
                          <span className="text-xs text-muted-foreground flex-1 text-center">
                            {Math.round(music.volume * 100)}%
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={music.increaseVolume}
                            className="p-1 h-auto"
                            aria-label="Increase volume"
                          >
                            <ChevronUp className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
              
              <Button 
                asChild 
                size="sm"
                className="bg-primary hover:bg-primary/90 font-medium px-5 text-[11px] tracking-[0.25em] uppercase rounded-none h-10"
              >
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden flex items-center px-4 ml-auto hover:bg-foreground/[0.02] transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-gradient-to-br from-background via-background to-background/95 z-50 lg:hidden backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
            
            <div className="relative flex flex-col h-full p-6">
              {/* Header with Logo and Close */}
              <div className="flex items-center justify-between mb-12">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <BrandMark />
                </motion.div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-primary/10 rounded-full transition-colors border border-border/30"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Menu Items */}
              <nav className="flex-1 flex flex-col justify-center space-y-4 overflow-y-auto">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    {link.children ? (
                      <div>
                        <button
                          onClick={() =>
                            setMobileExpanded(mobileExpanded === link.name ? null : link.name)
                          }
                          className={`w-full flex items-center justify-between text-2xl font-bold py-2 ${
                            isParentActive(link.children) ? "text-primary" : "text-foreground"
                          }`}
                        >
                          <span>{link.name}</span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${
                              mobileExpanded === link.name ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileExpanded === link.name && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-4 mt-2 space-y-2 border-l border-border/40"
                            >
                              {link.children.map((child) => (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  onClick={() => setIsOpen(false)}
                                  className={`block py-2 text-base ${
                                    isActive(child.path)
                                      ? "text-primary"
                                      : "text-muted-foreground hover:text-foreground"
                                  }`}
                                >
                                  {child.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={link.path!}
                        className={`group relative text-2xl font-bold transition-colors block py-2 ${
                          isActive(link.path!) ? "text-primary" : "text-foreground hover:text-primary"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        <span className="relative z-10">{link.name}</span>
                      </Link>
                    )}
                  </motion.div>
                ))}

                
                {/* Music Controls - Mobile */}
                {music && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: navLinks.length * 0.08 }}
                    className="pt-6 pb-4"
                  >
                    <div className="p-4 rounded-xl border border-border/50 bg-muted/30 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-muted-foreground">Background Music</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={music.togglePlay}
                          className="h-8 w-8 p-0"
                          aria-label={music.isPlaying ? "Pause background music" : "Play background music"}
                        >
                          {music.isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                        </Button>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={music.decreaseVolume}
                          className="h-8 w-8 p-0"
                          aria-label="Decrease volume"
                        >
                          <ChevronDown className="w-3 h-3" />
                        </Button>
                        <div className="flex-1 text-center">
                          <span className="text-sm font-medium text-foreground">
                            {Math.round(music.volume * 100)}%
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={music.increaseVolume}
                          className="h-8 w-8 p-0"
                          aria-label="Increase volume"
                        >
                          <ChevronUp className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (navLinks.length + 1) * 0.08 }}
                  className="pt-4"
                >
                  <Link
                    to="/contact"
                    className="inline-block w-full text-center px-8 py-4 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:scale-105 text-lg shadow-lg shadow-primary/20"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Started
                  </Link>
                </motion.div>
              </nav>

              {/* Footer Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex gap-6 justify-center text-sm text-muted-foreground pt-6 border-t border-border/30"
              >
                <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
                <span className="text-border">•</span>
                <a href="#" className="hover:text-foreground transition-colors">Terms</a>
                <span className="text-border">•</span>
                <a href="#" className="hover:text-foreground transition-colors">Contact</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
