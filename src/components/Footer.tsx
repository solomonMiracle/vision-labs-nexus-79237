import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Sparkles } from "lucide-react";
import logo from "@/assets/vizionmind-logo-new.png";

export const Footer = () => {
  return (
    <footer className="mt-auto relative">
      {/* Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-accent opacity-50" />
      
      <div className="glass-card-premium border-t border-white/5">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-accent blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                  <img src={logo} alt="Vision Labs" className="h-10 w-auto relative z-10 transition-transform group-hover:scale-110 duration-300" />
                </div>
                <span className="font-black text-xl gradient-text tracking-tight">VISION LABS</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pioneering blockchain and AI solutions that transform Africa's tech landscape through innovation and excellence.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full">
                <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                <span className="text-xs font-bold gradient-text uppercase tracking-wider">
                  Innovating Africa
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-foreground mb-6 text-base">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "Products", path: "/products" },
                  { name: "About Us", path: "/about" },
                  { name: "Impact", path: "/impact" },
                  { name: "Contact", path: "/contact" },
                ].map((link) => (
                  <li key={link.path}>
                    <Link 
                      to={link.path} 
                      className="text-base text-muted-foreground hover:text-foreground transition-all duration-300 inline-flex items-center group"
                    >
                      <span className="w-0 h-px bg-gradient-accent group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-bold text-foreground mb-6 text-base">Our Products</h3>
              <ul className="space-y-3">
                {[
                  { name: "BrainCare", desc: "Education Credentials" },
                  { name: "MediCare", desc: "Healthcare Records" },
                  { name: "Learnify Africa", desc: "Learning Management" },
                ].map((product) => (
                  <li key={product.name} className="group cursor-pointer">
                    <div className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                      {product.name}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{product.desc}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-foreground mb-6 text-base">Get In Touch</h3>
              <ul className="space-y-4">
                <li className="group">
                  <div className="flex items-start space-x-3 text-base text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer">
                    <div className="p-2 glass-card rounded-lg group-hover:bg-primary/10 transition-colors">
                      <Mail className="w-4 h-4 text-primary" />
                    </div>
                    <div className="pt-1">
                      <div className="font-semibold text-sm text-muted-foreground/70 mb-1">Email</div>
                      <span>info@visionlabs.africa</span>
                    </div>
                  </div>
                </li>
                <li className="group">
                  <div className="flex items-start space-x-3 text-base text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer">
                    <div className="p-2 glass-card rounded-lg group-hover:bg-secondary/10 transition-colors">
                      <Phone className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="pt-1">
                      <div className="font-semibold text-sm text-muted-foreground/70 mb-1">Phone</div>
                      <span>+234 (0) 123 456 7890</span>
                    </div>
                  </div>
                </li>
                <li className="group">
                  <div className="flex items-start space-x-3 text-base text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer">
                    <div className="p-2 glass-card rounded-lg group-hover:bg-tertiary/10 transition-colors">
                      <MapPin className="w-4 h-4 text-tertiary" />
                    </div>
                    <div className="pt-1">
                      <div className="font-semibold text-sm text-muted-foreground/70 mb-1">Location</div>
                      <span>Lagos, Nigeria</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/5 pt-8 mt-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-base text-muted-foreground text-center md:text-left">
                © {new Date().getFullYear()} <span className="font-bold gradient-text">Vision Labs</span>. Transforming Africa through Technology.
              </p>
              <div className="flex items-center space-x-3">
                {[
                  { Icon: Linkedin, href: "#", color: "hover:text-[#0077B5]" },
                  { Icon: Twitter, href: "#", color: "hover:text-[#1DA1F2]" },
                  { Icon: Facebook, href: "#", color: "hover:text-[#4267B2]" },
                ].map(({ Icon, href, color }, index) => (
                  <a
                    key={index}
                    href={href}
                    className={`p-2.5 glass-card rounded-lg text-muted-foreground ${color} transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-glow`}
                    aria-label={Icon.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};