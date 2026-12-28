import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ShieldCheck, SlidersHorizontal } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { CONSENT_CHANGED, CONSENT_DAYS, getCookieConsent, openCookieSettings } from "@/lib/cookie-consent";

const sections = [
  ["about-cookies", "About cookies"],
  ["storage-types", "Storage we use"],
  ["cookie-inventory", "Cookie and storage inventory"],
  ["external-services", "External services"],
  ["your-choices", "Managing your choices"],
  ["policy-updates", "Updates and contact"],
];

const inventory = [
  { name: "cookie-consent / vm_cookie_consent", provider: "VizionMinds · local storage, first-party cookie and session storage", purpose: "Records your privacy selection so it is respected across pages and visits; keeps a session fallback if persistent storage is restricted.", lifetime: "90 days when persistent storage is available. The fallback lasts for your current browser session (or current page when storage is blocked). Clear site data to remove saved choices.", category: "Essential" },
  { name: "sb-<project-ref>-auth-token", provider: "Supabase Auth · local storage / preview auth storage", purpose: "Maintains an authenticated session if you sign in to a feature that requires an account.", lifetime: "Session-dependent. Sign out or clear site storage to remove the locally saved session.", category: "Essential · if signed in" },
  { name: "voiceProvider", provider: "VizionMinds · local storage", purpose: "Remembers your chosen voice assistant provider when you permit preference storage and make a selection.", lifetime: "Until consent expires, is withdrawn, or site storage is cleared. Expired preferences are disregarded and cleared when the app next checks consent.", category: "Optional · preferences" },
];

export default function CookiePolicy() {
  const [consent, setConsent] = useState(() => getCookieConsent());
  useEffect(() => {
    const update = () => setConsent(getCookieConsent());
    window.addEventListener(CONSENT_CHANGED, update);
    window.addEventListener("storage", update);
    window.addEventListener("focus", update);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, update);
      window.removeEventListener("storage", update);
      window.removeEventListener("focus", update);
    };
  }, []);
  const preferenceStatus = consent ? (consent.preferences ? "Preferences allowed" : "Optional storage rejected") : "No choice recorded";
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Cookie Policy · VizionMinds Technology Group</title>
        <meta name="description" content="Understand the cookies and browser storage used by VizionMinds Technology Group and manage your privacy choices." />
        <link rel="canonical" href="https://www.viziontechnology.com/cookies" />
              <meta property="og:title" content="Cookie Policy · VizionMinds Technology Group" />
        <meta property="og:description" content="Understand the cookies and browser storage used by VizionMinds Technology Group and manage your privacy choices." />
        <meta property="og:url" content="https://www.viziontechnology.com/cookies" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cookie Policy · VizionMinds Technology Group" />
        <meta name="twitter:description" content="Understand the cookies and browser storage used by VizionMinds Technology Group and manage your privacy choices." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
      <Navigation />
      <main className="vm-policy">
        <header className="vm-policy-heading">
          <div className="container mx-auto px-6 lg:px-10">
            <p className="vm-policy-kicker"><Link to="/">Home</Link><span aria-hidden="true">/</span> Cookie Policy</p>
            <h1 className="font-display">Cookie Policy</h1>
            <p className="vm-policy-intro">Understand how VizionMinds Technology Group uses cookies and similar technologies, and control what is stored on your device.</p>
            <p className="vm-policy-date">Last updated: 28 December 2026</p>
          </div>
        </header>
        <div className="container mx-auto px-6 lg:px-10">
          <div className="vm-policy-layout">
            <aside className="vm-policy-sidebar">
              <nav aria-label="Cookie policy contents">
                <h2>On this page</h2>
                {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
              </nav>
            </aside>
            <div className="vm-policy-body">
              <div className="vm-policy-choice" aria-label="Current cookie preferences">
                <div className="vm-policy-choice-copy">
                  <div className="vm-cookie-icon"><ShieldCheck size={23} strokeWidth={1.7} aria-hidden="true" /></div>
                  <div><h2>Your cookie choices</h2><p aria-live="polite">{preferenceStatus}. Essential storage remains available.</p></div>
                </div>
                <button type="button" className="vm-cookie-button vm-cookie-save" onClick={openCookieSettings}><SlidersHorizontal size={16} aria-hidden="true" /> Manage cookie settings</button>
              </div>
              <section id="about-cookies">
                <h2>About cookies</h2>
                <p>Cookies are small files stored by a website in your browser. Related technologies, such as local storage, also allow a website to keep information on your device between visits. This policy covers the storage technologies used by the VizionMinds website itself.</p>
                <p>We distinguish essential storage from optional storage. You can browse the website without allowing optional storage.</p>
              </section>
              <section id="storage-types">
                <h2>Storage we use</h2>
                <div className="vm-policy-types">
                  <div><h3>Essential <span>Always active</span></h3><p>Used to remember privacy choices and support sign-in when you request authenticated services.</p></div>
                  <div><h3>Preferences <span>Optional</span></h3><p>Allows the website to remember the voice assistant provider you select. Disabled until you opt in.</p></div>
                  <div><h3>Analytics <span>Not in use</span></h3><p>No website analytics storage is configured in the current website version.</p></div>
                  <div><h3>Advertising <span>Not in use</span></h3><p>No advertising or cross-site marketing trackers are configured in the current website version.</p></div>
                </div>
              </section>
              <section id="cookie-inventory">
                <h2>Cookie and storage inventory</h2>
                <p>The following describes the browser storage identified in the website code. Some entries are only created when you use a particular feature.</p>
                <div className="vm-policy-inventory" role="region" aria-label="Cookie and storage inventory">
                  {inventory.map(item => <article key={item.name}>
                    <div className="vm-policy-inventory-header"><h3><code>{item.name}</code></h3><span>{item.category}</span></div>
                    <dl>
                      <div><dt>Provider and type</dt><dd>{item.provider}</dd></div>
                      <div><dt>Purpose</dt><dd>{item.purpose}</dd></div>
                      <div><dt>Duration</dt><dd>{item.lifetime}</dd></div>
                    </dl>
                  </article>)}
                </div>
              </section>
              <section id="external-services">
                <h2>External services</h2>
                <p>The website requests fonts from Google Fonts and may connect to Supabase when you use account or contact features. Voice assistant services connect to their respective providers only when you use those features. These connection requests are separate from the optional preference storage described here.</p>
                <p>Platform hosting and authentication services outside the website application may use their own necessary cookies. External sites and services you choose to visit maintain their own privacy notices and cookie settings.</p>
              </section>
              <section id="your-choices">
                <h2>Managing your choices</h2>
                <ul>
                  <li><strong>Accept all:</strong> permits essential and currently available optional preference storage.</li>
                  <li><strong>Reject optional:</strong> keeps essential storage only and removes the saved voice assistant preference.</li>
                  <li><strong>Manage preferences:</strong> select whether optional preference storage is enabled, then save your choice.</li>
                </ul>
                <p>You can change or withdraw your choice at any time using Cookie settings in the footer. Your selection is valid for {CONSENT_DAYS} days when persistent browser storage is available; after that, the website asks you again. If your browser blocks persistent storage, the website remembers the selection for the session where possible. You may also delete cookies and local storage using your browser settings. Clearing essential storage may sign you out or reset your browser preferences.</p>
                <button type="button" className="vm-cookie-button" onClick={openCookieSettings}>Manage cookie settings</button>
              </section>
              <section id="policy-updates">
                <h2>Updates and contact</h2>
                <p>We review this policy when the website's storage practices change. If we introduce new optional storage or purposes requiring consent, we will update the information and ask for a new choice before enabling them.</p>
                <p>For questions about the use of cookies by VizionMinds Technology Group, contact Vizionminds LTD through our <Link to="/contact" className="vm-cookie-text-link">contact page</Link> or email <a className="vm-cookie-text-link" href="mailto:miracle.agholor@viziontechnology.com">miracle.agholor@viziontechnology.com</a>.</p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer compact />
    </div>
  );
}
