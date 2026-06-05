import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Package, Info, TrendingUp, Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/vizionmind-logo-new.png";

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Technology", path: "/products", icon: Package },
    { name: "About", path: "/about", icon: Info },
    { name: "Impact", path: "/impact", icon: TrendingUp },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 p-3 glass-card rounded-xl shadow-card border border-border hover:shadow-primary transition-all duration-300 group"
        aria-label="Toggle sidebar"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-foreground" />
        ) : (
          <Menu className="w-6 h-6 text-foreground" />
        )}
      </motion.button>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 h-full w-80 max-w-[85vw] glass-card-premium z-50 overflow-y-auto border-r border-border shadow-elevated"
            >
              {/* Header */}
              <div className="p-6 border-b border-border/50">
                <div className="flex items-center space-x-3 mb-4">
                  <img src={logo} alt="Vision Labs" className="h-10 w-auto" />
                  <span className="font-black text-xl gradient-text tracking-tight">
                    VISION LABS
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Innovating Africa's Digital Future
                </p>
              </div>

              {/* Navigation Links */}
              <nav className="p-6 space-y-2">
                {navLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                          isActive(link.path)
                            ? "bg-gradient-accent text-white shadow-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                        }`}
                      >
                        <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                          isActive(link.path) ? "text-white" : ""
                        }`} />
                        <span className="font-semibold">{link.name}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Footer CTA */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border/50 bg-gradient-to-t from-background to-transparent">
                <div className="mb-4 p-4 glass-card rounded-xl text-center">
                  <h4 className="font-bold text-base mb-1 gradient-text">Ready to Start?</h4>
                  <p className="text-xs text-muted-foreground">
                    Transform your ideas into reality
                  </p>
                </div>
                <Button 
                  asChild 
                  size="lg" 
                  className="w-full rounded-full bg-gradient-accent shadow-primary border-0 font-bold hover:shadow-neon transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  <Link to="/contact">Get Started</Link>
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};