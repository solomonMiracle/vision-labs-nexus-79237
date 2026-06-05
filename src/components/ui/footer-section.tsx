'use client';
import React from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImage from '@/assets/vizionmind-logo-new.png';

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: 'Platforms',
    links: [
      { title: 'All Platforms', href: '/platforms' },
      { title: 'Analytical Intelligence', href: '/platforms/analytical-intelligence' },
      { title: 'Space Intelligence', href: '/platforms/space-intelligence' },
      { title: 'Digital Twin', href: '/platforms/digital-twin' },
    ],
  },
  {
    label: 'Group',
    links: [
      { title: 'Services', href: '/services' },
      { title: 'Impact', href: '/impact' },
      { title: 'About', href: '/about' },
      { title: 'Contact', href: '/contact' },
    ],
  },
  {
    label: 'Legal',
    links: [
      { title: 'Privacy Policy', href: '/privacy' },
      { title: 'Terms of Service', href: '/terms' },
    ],
  },
  {
    label: 'Connect',
    links: [
      { title: 'LinkedIn', href: '#', icon: LinkedinIcon },
      { title: 'Facebook', href: '#', icon: FacebookIcon },
      { title: 'Instagram', href: '#', icon: InstagramIcon },
      { title: 'Youtube', href: '#', icon: YoutubeIcon },
    ],
  },
];


export function Footer() {
  return (
    <footer className="relative w-full max-w-7xl mx-auto border-t border-border bg-[radial-gradient(40%_140px_at_50%_0%,hsl(var(--primary)/8%),transparent)] px-6 py-14 lg:py-20">
      <div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

      <div className="grid w-full gap-12 lg:grid-cols-12 lg:gap-16">
        <AnimatedContainer className="lg:col-span-5 space-y-6">
          <img
            src={logoImage}
            alt="VizionMinds Technology"
            className="h-14 w-auto object-contain"
          />
          <div className="space-y-3 text-sm leading-relaxed">
            <p className="text-foreground font-medium">
              © 2026 VizionMinds Technology Group. All rights reserved.
            </p>
            <p className="text-muted-foreground">
              Vizionminds LTD, Registered in England and Wales (United Kingdom)
            </p>
            <p className="text-muted-foreground">
              Vision Labs LTD, Registered in Nigeria
            </p>
            <p className="text-muted-foreground/80 pt-2 text-xs tracking-wide">
              Operating across the UK, United States, and Pan-African markets.
            </p>
          </div>
        </AnimatedContainer>

        <div className="lg:col-span-7 grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{section.label}</h3>
                <ul className="text-muted-foreground mt-4 space-y-2.5 text-sm">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <Link
                        to={link.href}
                        className="hover:text-foreground inline-flex items-center transition-all duration-300"
                      >
                        {link.icon && <link.icon className="me-1.5 size-4" />}
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </footer>
  );
}

type ViewAnimationProps = {
  delay?: number;
  className?: ComponentProps<typeof motion.div>['className'];
  children: ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
