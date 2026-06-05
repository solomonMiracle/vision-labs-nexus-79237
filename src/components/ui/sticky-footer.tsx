import React from 'react';
import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Button } from './button';
import { Link } from 'react-router-dom';
import logo from "@/assets/vizionmind-logo-new.png";

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterLinkGroup {
  label: string;
  links: FooterLink[];
}

type StickyFooterProps = React.ComponentProps<'footer'>;

export function StickyFooter({ className, ...props }: StickyFooterProps) {
	return (
		<footer
			className={cn('relative h-[550px] w-full', className)}
			style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
			{...props}
		>
			<div className="fixed bottom-0 h-[550px] w-full">
				<div className="sticky top-[calc(100vh-550px)] h-full overflow-y-auto">
					<div className="relative flex size-full flex-col justify-between gap-4 glass-card-premium border-t border-primary/30 px-4 py-6 md:px-12 bg-gradient-to-b from-background/95 via-background to-background">
            <div
              aria-hidden
              className="absolute inset-0 isolate z-0 contain-strict"
            >
              <div className="bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsl(var(--primary)/.06)_0,hsla(0,0%,55%,.02)_50%,hsl(var(--primary)/.01)_80%)] absolute top-0 left-0 h-320 w-140 -translate-y-87.5 -rotate-45 rounded-full" />
              <div className="bg-[radial-gradient(50%_50%_at_50%_50%,hsl(var(--primary)/.04)_0,hsl(var(--primary)/.01)_80%,transparent_100%)] absolute top-0 left-0 h-320 w-60 [translate:5%_-50%] -rotate-45 rounded-full" />
            </div>
            <div className="mt-4 flex flex-col gap-6 md:flex-row xl:mt-0">
              <AnimatedContainer className="w-full max-w-sm min-w-2xs space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-accent blur-lg opacity-50" />
                    <img src={logo} alt="Vision Labs" className="h-9 w-auto relative z-10" />
                  </div>
                  <span className="font-black text-base gradient-text tracking-tight">VISION LABS</span>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Building scalable, intelligent technologies for a transparent and connected future across Africa and beyond.
                </p>
                <div className="flex gap-2">
                  {socialLinks.map((link) => (
                    <Button key={link.title} size="icon" variant="outline" className="size-8 hover:bg-primary/20 hover:border-primary/50 transition-all" asChild>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        <link.icon className="size-4" />
                      </a>
                    </Button>
                  ))}
                </div>
              </AnimatedContainer>
              {footerLinkGroups.map((group, index) => (
                <AnimatedContainer
                  key={group.label}
                  delay={0.1 + index * 0.1}
                  className="w-full"
                >
                  <div className="mb-6 md:mb-0">
                    <h3 className="text-xs uppercase font-bold gradient-text tracking-wider mb-3">{group.label}</h3>
                    <ul className="text-muted-foreground space-y-1.5 text-xs">
                      {group.links.map((link) => (
                        <li key={link.title}>
                          <Link
                            to={link.href}
                            className="hover:text-foreground inline-flex items-center transition-all duration-300"
                          >
                            {link.icon && <link.icon className="me-1 size-4" />}
                            {link.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedContainer>
              ))}
            </div>
            <div className="text-muted-foreground flex flex-col items-center justify-between gap-2 border-t border-primary/20 pt-3 text-xs md:flex-row">
              <p>© 2025 Vision Labs Nigeria. All rights reserved.</p>
              <p className="gradient-text font-semibold text-sm">Innovating Africa's Digital Future</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const socialLinks = [
  { title: 'LinkedIn', href: '#', icon: Linkedin },
  { title: 'Twitter', href: '#', icon: Twitter },
  { title: 'Facebook', href: '#', icon: Facebook },
  { title: 'Instagram', href: '#', icon: Instagram },
];

const footerLinkGroups: FooterLinkGroup[] = [
  {
    label: 'Technology',
    links: [
      { title: 'AI Solutions', href: '#' },
      { title: 'Blockchain', href: '#' },
      { title: 'IoT Systems', href: '#' },
      { title: 'Cloud Computing', href: '#' },
      { title: 'Agentic Platform', href: '/products' },
    ],
  },
  {
    label: 'Solutions',
    links: [
      { title: 'Education', href: '#' },
      { title: 'Healthcare', href: '#' },
      { title: 'Finance', href: '#' },
      { title: 'Enterprise', href: '#' },
      { title: 'Impact', href: '/impact' },
    ],
  },
  {
    label: 'Resources',
    links: [
      { title: 'Documentation', href: '#' },
      { title: 'Research Hub', href: '#' },
      { title: 'Case Studies', href: '#' },
      { title: 'Blog', href: '#' },
      { title: 'API Reference', href: '#' },
    ],
  },
  {
    label: 'Company',
    links: [
      { title: 'About Us', href: '/about' },
      { title: 'Products', href: '/products' },
      { title: 'Partnerships', href: '#' },
      { title: 'Careers', href: '#' },
      { title: 'Contact', href: '/contact' },
    ],
  },
];

type AnimatedContainerProps = {
  children?: React.ReactNode;
  delay?: number;
  className?: string;
};

function AnimatedContainer({
  delay = 0.1,
  children,
  className,
}: AnimatedContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
    >
      {children}
    </motion.div>
  );
}
