import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { Link } from "react-router-dom";
import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { PhotographicHero, type HeroTone } from "@/components/ui/photographic-hero";
import { ENGINEERING_NAME, ENGINEERING_SANDBOX, ENGINEERING_REQUEST_ROUTE, ENGINEERING_FILES_ROUTE } from "@/lib/engineering-beta";
import "./home-design2.css";

const Index = () => {
  const [heroTone, setHeroTone] = useState<HeroTone | null>("light");
  return (
    <>
      <Helmet>
        <title>VizionMinds · Engineering Intelligence</title>
        <meta name="description" content="Research-led engineering for intelligent, resilient systems. Explore VizionMinds Engineering, our browser-based engineering Sandbox, research and innovation collaborations." />
        <link rel="canonical" href="https://www.viziontechnology.com/" />
        <meta property="og:title" content="VizionMinds · Engineering Intelligence" />
        <meta property="og:description" content="Research-led engineering for intelligent, resilient systems." />
        <meta property="og:url" content="https://www.viziontechnology.com/" />
              <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="VizionMinds · Engineering Intelligence" />
        <meta name="twitter:description" content="Research-led engineering for intelligent, resilient systems." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
      <div className="min-h-screen design2-home">
        <Navigation heroTone={heroTone} />
        <main id="main-content">
          <CinematicJourney continuous calm showRail={false}>
            <PhotographicHero onToneChange={setHeroTone} />

            <CinematicScene id="build">
              <section className="vm-home-flagship">
                <div className="vm-home-flagship-art" aria-hidden="true">
                  <img src="/hero-concepts/digital-twin.webp" loading="lazy" decoding="async" alt="" width={1672} height={941}/>
                </div>
                <div className="vm-home-shell vm-home-flagship-content">
                  <div className="vm-home-flagship-copy">
                    <p className="vm-home-eyebrow">Engineering Sandbox · Free testing by invitation</p>
                    <h2>{ENGINEERING_NAME}.</h2>
                    <p>Explore digital twins, inspect robotic arms and try electronics design and fabrication review in one browser-based workspace.</p>
                    <div className="vm-home-beta-actions">
                      <Link className="vm-home-button vm-home-button-light" to={ENGINEERING_REQUEST_ROUTE}>Request free access <ArrowRight size={18}/></Link>
                      <a className="vm-home-beta-link" href={ENGINEERING_SANDBOX}>Already invited? Open the Sandbox</a>
                      <Link className="vm-home-beta-link" to={ENGINEERING_FILES_ROUTE}>Engineering files and quickstart</Link>
                    </div>
                  </div>
                </div>
                <span className="vm-home-concept">Concept visualisation</span>
              </section>
              <div className="vm-home-platforms vm-home-shell" aria-label="Explore more technology">
                <Link to="/platforms/analytical-intelligence"><span>Analytical Intelligence</span><ArrowRight size={17}/></Link>
                <Link to="/platforms/space-intelligence"><span>Space Intelligence</span><ArrowRight size={17}/></Link>
                <Link to="/services"><span>Engineering capabilities</span><ArrowRight size={17}/></Link>
              </div>
            </CinematicScene>

            <CinematicScene id="projects-evidence">
              <section className="vm-home-shell vm-home-evidence" id="research">
                <div className="vm-home-evidence-grid">
                  <div className="vm-home-research">
                    <p className="vm-home-eyebrow">Research &amp; evidence</p>
                    <h2>Research into reality.</h2>
                    <span className="vm-home-redline" aria-hidden="true"/>
                    <p className="vm-home-lead">Engineering starts with better questions. We turn research into prototypes, test what works and identify the next steps towards physical validation.</p>
                    <div className="vm-home-research-actions">
                      <Link className="vm-home-button" to="/research">Explore our research <ArrowRight size={18}/></Link>
                      <Link className="vm-home-textlink" to="/research#propose">Propose a challenge <ArrowRight size={16}/></Link>
                    </div>
                  </div>
                  <figure className="vm-home-evidence-photo">
                    <img src="/research-photos/fabrication-workshop.webp" alt="Participants around fabrication equipment during a laboratory visit" loading="lazy" decoding="async" width={1536} height={1152}/>
                    <figcaption>Laboratory visit · Original photograph</figcaption>
                  </figure>
                </div>
                <div className="vm-home-validation" id="validation">
                  <div>
                    <h3>5G &amp; 6G research</h3>
                    <p>Agentic network resilience, wireless power scheduling and RF systems.</p>
                  </div>
                  <div>
                    <h3>Research outputs</h3>
                    <p>Published telecommunications research and reproducible engineering benchmarks.</p>
                  </div>
                  <Link className="vm-home-textlink" to="/research#publications">Explore publications <ArrowRight size={16}/></Link>
                </div>
              </section>
            </CinematicScene>

            <CinematicScene id="impact">
              <section className="vm-home-shell vm-home-impact">
                <div className="vm-home-impact-heading">
                  <div>
                    <p className="vm-home-eyebrow">Education, enterprise &amp; collaboration</p>
                    <h2>Built through collaboration.</h2>
                  </div>
                  <Link className="vm-home-textlink" to="/impact">Explore our impact <ArrowRight size={16}/></Link>
                </div>
                <div className="vm-home-impact-links">
                  <Link to="/impact#community"><h3>Enterprise 360 <ArrowRight size={17}/></h3><p>Supporting planned student enterprise and bootcamp activities.</p></Link>
                  <Link to="/impact#vx-international"><h3>VX International <ArrowRight size={17}/></h3><p>Technology and enterprise convening.</p></Link>
                  <Link to="/impact#asset-vizion-alliance"><h3>ASSET VIZION Alliance <ArrowRight size={17}/></h3><p>International research and innovation collaboration.</p></Link>
                </div>
                <div className="vm-home-workshop">
                  <div><h3>Learn by building.</h3><p>Explore proposed digital twin workshops and engineering knowledge exchange.</p></div>
                  <Link className="vm-home-textlink" to="/contact?workshop=1">Enquire about a pilot <ArrowRight size={16}/></Link>
                </div>
              </section>
            </CinematicScene>

            <CinematicScene id="connect" footer><Footer compact /></CinematicScene>
          </CinematicJourney>
        </main>
      </div>
    </>
  );
};
export default Index;
