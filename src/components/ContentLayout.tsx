import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Button } from "@/components/ui/button";

export function PageMeta({ title, description, path }: { title: string; description: string; path: string }) {
  return <Helmet><title>{title}</title><meta name="description" content={description} /><link rel="canonical" href={`https://www.viziontechnology.com${path}`} /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={`https://www.viziontechnology.com${path}`} /><meta property="og:type" content="website" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} /></Helmet>;
}

export function ContentSection({ label, title, intro, children, id }: { label: string; title: string; intro?: string; children?: ReactNode; id?: string }) {
  return <section id={id} className="border-t border-border/60 py-20 md:py-28 scroll-mt-24"><div className="container mx-auto px-6 lg:px-10 max-w-7xl"><div className="grid lg:grid-cols-12 gap-8 mb-12 items-end"><div className="lg:col-span-7"><p className="font-mono text-xs uppercase tracking-widest text-primary mb-5">{label}</p><h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">{title}</h2></div>{intro && <p className="lg:col-span-5 text-muted-foreground leading-relaxed">{intro}</p>}</div>{children}</div></section>;
}

export function ContentLayout({ title, description, path, label, heading, intro, video = "/hero-tech-video.mp4", children }: { title: string; description: string; path: string; label: string; heading: string; intro: string; video?: string; children: ReactNode }) {
  return <div className="min-h-screen bg-background text-foreground"><PageMeta title={title} description={description} path={path} /><Navigation /><section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28"><div className="absolute inset-0"><video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-40"><source src={video} type="video/mp4" /></video><div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/50" /></div><div className="container mx-auto px-6 lg:px-10 max-w-7xl relative"><p className="font-mono text-xs uppercase tracking-widest text-primary mb-7">{label}</p><h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.08] max-w-5xl">{heading}</h1><p className="mt-8 max-w-2xl text-muted-foreground leading-relaxed">{intro}</p></div></section>{children}<Footer /></div>;
}

export function ContactAction({ text = "Partner with us", to = "/contact" }: { text?: string; to?: string }) {
  return <Button asChild size="lg" className="rounded-none h-auto min-h-12 px-6 py-4 whitespace-normal text-left"><Link to={to}>{text}<ArrowUpRight className="ml-3 w-4 h-4 shrink-0" /></Link></Button>;
}
