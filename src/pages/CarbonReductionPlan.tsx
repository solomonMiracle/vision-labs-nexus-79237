import { Helmet } from "react-helmet-async";
import { FileText, ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Button } from "@/components/ui/button";
import plan from "@/assets/carbon-reduction-plan-2026.pdf.asset.json";

const CarbonReductionPlan = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Helmet>
      <title>Carbon Reduction Plan · VizionMinds Technology Group</title>
      <meta name="description" content="Read VizionMinds Ltd's Carbon Reduction Plan, including emissions targets, measurement methods and annual progress reporting." />
      <link rel="canonical" href="https://www.viziontechnology.com/carbon-reduction-plan" />
      <meta property="og:title" content="Carbon Reduction Plan · VizionMinds Technology Group" />
      <meta property="og:description" content="VizionMinds Ltd's public commitments to measuring and reducing greenhouse gas emissions." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.viziontechnology.com/carbon-reduction-plan" />
      <meta name="twitter:card" content="summary" />
            <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:title" content="Carbon Reduction Plan · VizionMinds Technology Group" />
        <meta name="twitter:description" content="VizionMinds Ltd's public commitments to measuring and reducing greenhouse gas emissions." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
    <Navigation />
    <main>
      <section className="border-b border-border/40">
        <div className="container mx-auto px-6 lg:px-10 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <p className="font-mono text-xs uppercase text-muted-foreground mb-6">VizionMinds Technology Group · Sustainability</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-tight">Carbon Reduction Plan</h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-base lg:text-lg leading-relaxed">
            Our commitment to measuring and reducing greenhouse gas emissions across our operations and value chain, with annual public progress reporting.
          </p>
          <p className="font-mono text-xs text-muted-foreground mt-6">VizionMinds Ltd · Plan dated 17 November 2026</p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Button asChild variant="outline">
              <a href={plan.url} target="_blank" rel="noopener noreferrer"><FileText />Read the plan (PDF)<ArrowUpRight /></a>
            </Button>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-6 lg:px-10 py-16 lg:py-20" aria-labelledby="document-heading">
        <div className="grid lg:grid-cols-12 gap-8 mb-10">
          <h2 id="document-heading" className="font-display text-2xl lg:text-3xl font-medium lg:col-span-4">Our published plan</h2>
          <div className="lg:col-span-8 max-w-3xl text-muted-foreground leading-relaxed space-y-4">
            <p>The plan sets out our organisational boundary, emissions sources, reduction measures, targets and governance. Our first measured emissions baseline will be published after our first financial year.</p>
            <p>The Founder and CEO is accountable for the plan. Annual updates will report emissions by scope, progress against the baseline and actions taken.</p>
          </div>
        </div>
        <div className="border-y border-border/60 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <FileText className="w-8 h-8 text-primary shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-display text-xl">Carbon Reduction Plan 2026</h3>
              <p className="text-sm text-muted-foreground mt-2">VizionMinds Ltd · PDF · 2 pages</p>
            </div>
          </div>
          <Button asChild variant="outline" className="self-start sm:self-auto">
            <a href={plan.url} target="_blank" rel="noopener noreferrer">Open document<ArrowUpRight /></a>
          </Button>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default CarbonReductionPlan;