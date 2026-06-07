'use client';
import React from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LinkedinIcon, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';


interface FooterLink {
  title: string;
  href: string;
}

interface FooterSection {
  label: string;
  code: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: 'Platforms',
    code: '01',
    links: [
      { title: 'All Platforms', href: '/platforms' },
      { title: 'Analytical Intelligence', href: '/platforms/analytical-intelligence' },
      { title: 'Space Intelligence', href: '/platforms/space-intelligence' },
      { title: 'Digital Twin', href: '/platforms/digital-twin' },
    ],
  },
  {
    label: 'Group',
    code: '02',
    links: [
      { title: 'About', href: '/about' },
      { title: 'Services', href: '/services' },
      { title: 'Impact', href: '/impact' },
      { title: 'Contact', href: '/contact' },
    ],
  },
  {
    label: 'Legal',
    code: '03',
    links: [
      { title: 'Privacy Policy', href: '/privacy' },
      { title: 'Terms of Service', href: '/terms' },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-border/60 bg-background">
      {/* Top — large editorial wordmark */}
      <div className="container mx-auto px-6 lg:px-10 pt-20 pb-12 lg:pt-28 lg:pb-16">
        <AnimatedContainer>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                Vizion Minds Technology Group
              </p>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-8xl font-semibold leading-[0.95] tracking-tight">
                Long-horizon work,
                <span className="block text-primary italic font-light">delivered with care.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pl-8 lg:border-l border-border/60">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
              >
                Start a conversation
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                Direct line to the leadership team. Responses within one working day.
              </p>
            </div>
          </div>
        </AnimatedContainer>
      </div>

      {/* Directory */}
      <div className="border-t border-border/50">
        <div className="container mx-auto px-6 lg:px-10 py-14 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <AnimatedContainer className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 flex items-center justify-center bg-primary text-primary-foreground rounded-sm shadow-[0_0_24px_-6px_hsl(var(--primary)/0.6)]">
                  <span className="font-display text-2xl font-bold italic leading-none">V</span>
                </div>
                <div className="leading-none">
                  <div className="font-display text-lg font-semibold tracking-tight">VizionMinds</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-1">
                    Technology Group
                  </div>
                </div>
              </div>
              <div className="space-y-3 text-sm leading-relaxed max-w-md">
                <p className="text-foreground">
                  An early-stage, research-driven applied AI group operating through Vizionminds LTD (UK) and Vision Labs LTD (Nigeria).
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground pt-2">
                  vizionmindstechnology.com
                </p>
              </div>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 border border-border/60 hover:border-primary hover:text-primary transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </AnimatedContainer>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {footerLinks.map((section, index) => (
                <AnimatedContainer key={section.label} delay={0.1 + index * 0.08}>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-5">
                      {section.code} — {section.label}
                    </p>
                    <ul className="space-y-3 text-sm">
                      {section.links.map((link) => (
                        <li key={link.title}>
                          <Link
                            to={link.href}
                            className="text-foreground/80 hover:text-primary transition-colors"
                          >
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
        </div>
      </div>

      {/* Legal strip */}
      <div className="border-t border-border/50">
        <div className="container mx-auto px-6 lg:px-10 py-8">
          <div className="grid md:grid-cols-3 gap-6 text-xs">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                Entity — UK
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Vizionminds LTD · Registered in England and Wales
              </p>
              <p className="text-muted-foreground mt-1">
                Co. No. 16939575 · 170 West Road, Westcliff-On-Sea, SS0 9DD
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                Entity — Nigeria
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Vision Labs LTD · Registered in Nigeria
              </p>
              <p className="text-muted-foreground mt-1">
                Operating across UK, United States, and Pan-African markets
              </p>
            </div>
            <div className="md:text-right">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                © {year}
              </p>
              <p className="text-foreground/80 leading-relaxed">
                VizionMinds Technology Group
              </p>
              <p className="text-muted-foreground mt-1">All rights reserved.</p>
            </div>
          </div>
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
