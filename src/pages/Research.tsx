import { useEffect, useRef, useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Check, Copy } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/ui/footer-section";
import { CinematicJourney, CinematicScene } from "@/components/ui/cinematic-journey";
import { researchDirections, researchThemes, collaborationTypes, type ResearchDirection } from "@/data/research-directions";
import { supabase } from "@/integrations/supabase/client";
import "./research.css";

const companyEmail = "miracle.agholor@viziontechnology.com";
const configured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY &&
  !String(import.meta.env.VITE_SUPABASE_URL).includes("preview.invalid") &&
  String(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) !== "preview-only");

const initial = { name: "", email: "", company: "", area: "", title: "", challenge: "", collaboration: "" };
type Proposal = typeof initial;

function makeBrief(p: Proposal) {
  return [
    "Research challenge proposal", "",
    "Name: " + p.name.trim(),
    "Email: " + p.email.trim(),
    "Organisation: " + (p.company.trim() || "Not specified"),
    "Research area: " + p.area,
    "Collaboration: " + p.collaboration,
    "", "Question or project title:", p.title.trim(),
    "", "Challenge and potential application:", p.challenge.trim(),
  ].join("\n");
}

export default function Research() {
  const [theme, setTheme] = useState<string>("All research");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [proposal, setProposal] = useState<Proposal>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "received" | "email" | "uncertain" | "error">("idle");
  const [prepared, setPrepared] = useState("");
  const [preparedTitle, setPreparedTitle] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const proposalTitle = useRef<HTMLInputElement>(null);
  const formSection = useRef<HTMLElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const reduced = useReducedMotion();
  const visible = researchDirections.filter(d => theme === "All research" || d.theme === theme);

  useEffect(() => {
    if (location.hash === "#propose") {
      const frame = requestAnimationFrame(() => formSection.current?.scrollIntoView({ block: "start", behavior: "instant" }));
      return () => cancelAnimationFrame(frame);
    }
  }, [location.hash]);

  useEffect(() => {
    if (status === "received" || status === "email" || status === "uncertain" || status === "error") result.current?.focus({ preventScroll: true });
  }, [status]);

  const update = (key: keyof Proposal, value: string) => {
    setProposal(p => ({ ...p, [key]: value }));
    if(status !== "idle") setStatus("idle");
    setCopied(false); setCopyFailed(false);
    setPrepared("");
  };

  function propose(direction: ResearchDirection) {
    setProposal(p => ({ ...p, area: direction.area, title: p.title.trim() || direction.question }));
    setStatus("idle");
    setPrepared("");
    formSection.current?.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
    proposalTitle.current?.focus({ preventScroll: true });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    if (![proposal.name, proposal.title, proposal.challenge].every(x => x.trim())) {
      setPrepared(""); setStatus("error"); return;
    }
    const brief = makeBrief(proposal);
    setPrepared(brief);
    setPreparedTitle("Research challenge: " + proposal.title.trim());
    setCopied(false); setCopyFailed(false);
    if (!configured) { setStatus("email"); return; }
    setStatus("sending");
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-message", {
        body: { name: proposal.name.trim(), email: proposal.email.trim(), company: proposal.company.trim(), subject: "Research challenge: " + proposal.title.trim(), message: brief },
      });
      if(error || !data?.ok) {setStatus("error"); return;}
      // Older versions of the contact endpoint do not attest successful persistence.
      // Only confirm receipt if storage or notification queuing was explicitly acknowledged.
      const queued = data.notificationQueued === true || (Array.isArray(data.enqueueResults) && data.enqueueResults.some((r: {ok?: boolean}) => r.ok === true));
      if(data.stored === true || queued) setStatus("received");
      else setStatus("uncertain");
    } catch { setStatus("error"); }
  }

  const mail = "mailto:" + companyEmail + "?subject=" + encodeURIComponent(preparedTitle) + "&body=" + encodeURIComponent(prepared);
  async function copyBrief() {
    try { await navigator.clipboard.writeText(prepared); setCopied(true); }
    catch { setCopied(false); setCopyFailed(true); }
  }
  return <>
    <Helmet>
      <title>Research &amp; Innovation | VizionMinds Technology Group</title>
      <meta name="description" content="Explore VizionMinds research questions across agentic AI, RF, digital twins, renewable energy, drones and space intelligence. Propose a research collaboration." />
      <link rel="canonical" href="https://www.viziontechnology.com/research" />
    </Helmet>
    <div className="research-page min-h-screen bg-background">
      <Navigation />
      <CinematicJourney continuous calm showRail={false}>
        <main>
          <section className="research-hero">
            <div className="research-inner">
              <motion.div initial={reduced ? false : {opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.38,ease:"easeOut"}}>
                <p className="research-kicker">Research &amp; Innovation</p>
                <h1>Better questions.<br/><em>Better technology.</em></h1>
                <div className="research-hero-bottom">
                  <p>Investigating the challenges that shape intelligent, resilient systems — from the circuit to the connected world.</p>
                  <div className="research-actions"><a className="research-primary" href="#questions">Explore research questions</a><a className="research-secondary" href="#propose">Propose a challenge</a></div>
                </div>
              </motion.div>
            </div>
          </section>
          <CinematicScene id="questions">
            <div className="research-inner research-section">
              <div className="research-section-heading"><h2>Research questions</h2><p>Our areas of inquiry and proposed investigations. Development stages are distinguished from validated results.</p></div>
              <div className="research-filters" aria-label="Filter research questions">
                {researchThemes.map(t=><button type="button" key={t} aria-pressed={theme===t} onClick={()=>{setTheme(t);setExpanded(null);}}>{t}</button>)}
              </div>
              <div className="research-question-list">
                {visible.map(d=>{
                  const open=expanded===d.id;
                  return <article key={d.id} className={open?"research-question is-open":"research-question"}>
                    <button type="button" aria-expanded={open} aria-controls={"detail-"+d.id} onClick={()=>setExpanded(open?null:d.id)} className="research-question-trigger">
                      <span className="research-area"><strong>{d.area}</strong><small>{d.status}</small></span>
                      <span className="research-question-text">{d.question}</span>
                      <ChevronDown aria-hidden="true" size={20} />
                    </button>
                    <div id={"detail-"+d.id} hidden={!open} className="research-detail">
                      <div><h3>Proposed approach</h3><p>{d.approach}</p></div>
                      <div><h3>Evaluation criteria</h3><p>{d.evaluation}</p></div>
                      <div className="research-detail-actions"><Link to={d.link}>{d.linkText}</Link><button type="button" className="research-secondary" onClick={()=>propose(d)}>Propose a related challenge</button></div>
                    </div>
                  </article>;
                })}
              </div>
              <div className="research-evidence-link"><p>Explore the current digital twin project and its development milestones.</p><Link to="/#projects-evidence">Projects &amp; evidence</Link></div>
            </div>
          </CinematicScene>
          <section className="research-collaboration" id="propose" ref={formSection}>
            <div className="research-inner research-proposal-layout">
              <div className="research-proposal-copy">
                <p className="research-kicker">Collaborate with us</p>
                <h2>Bring us a<br/><em>research challenge.</em></h2>
                <p>Universities, researchers, founders and industry teams are invited to share a question, problem or proposed research collaboration.</p>
                <div className="research-partners">
                  <Link to="/about"><strong>VizionMinds Technology Group</strong><span>Applied research and engineering</span></Link>
                  <Link to="/impact#asset-vizion-alliance"><strong>ASSET VIZION Alliance</strong><span>Academic and research collaboration</span></Link>
                  <Link to="/impact#vx-international"><strong>VX International</strong><span>Knowledge exchange and innovation engagement</span></Link>
                </div>
              </div>
              <form onSubmit={submit} className="research-form">
                <div className="research-form-heading"><h3>Propose a research challenge</h3><p>Fields marked * are required.</p></div>
                <fieldset disabled={status==="sending" || status==="received"}>
                  <div className="research-form-grid">
                    <label>Full name *<input autoComplete="name" required maxLength={100} value={proposal.name} onChange={e=>update("name",e.target.value)}/></label>
                    <label>Email *<input type="email" autoComplete="email" required maxLength={150} value={proposal.email} onChange={e=>update("email",e.target.value)}/></label>
                    <label className="research-full">Organisation or institution<input autoComplete="organization" maxLength={120} value={proposal.company} onChange={e=>update("company",e.target.value)}/></label>
                    <label>Research discipline *<select required value={proposal.area} onChange={e=>update("area",e.target.value)}><option value="">Select discipline</option>{researchDirections.map(d=><option key={d.id}>{d.area}</option>)}<option>Interdisciplinary / other</option></select></label>
                    <label>Collaboration type *<select required value={proposal.collaboration} onChange={e=>update("collaboration",e.target.value)}><option value="">Select collaboration</option>{collaborationTypes.map(c=><option key={c}>{c}</option>)}</select></label>
                    <label className="research-full">Research question or project title *<input ref={proposalTitle} required maxLength={180} value={proposal.title} onChange={e=>update("title",e.target.value)} placeholder="What would you like to investigate?"/></label>
                    <label className="research-full">Describe the challenge *<textarea required rows={6} maxLength={1600} value={proposal.challenge} onChange={e=>update("challenge",e.target.value)} placeholder="Explain the problem, potential application, and what you hope to achieve."/><span className="research-count">{proposal.challenge.length}/1600</span></label>
                  </div>
                  <label className="research-consent"><input type="checkbox" required/> <span>I agree to be contacted about this proposal. I have not included confidential or sensitive information.</span></label>
                  {!configured && <p className="research-form-note">This preview prepares an email for you to review and send to VizionMinds. It does not send or store the proposal automatically.</p>}
                  <button type="submit" className="research-primary" disabled={status==="sending" || status==="received"}>{status==="sending"?"Submitting…":configured?"Submit research proposal":"Prepare proposal email"}</button>
                </fieldset>
                {status==="received" && <div className="research-result" ref={result} role="status" tabIndex={-1}><Check size={20}/><div><strong>Proposal received.</strong><p>Thank you for sharing your research challenge.</p><button type="button" className="research-secondary" onClick={()=>{setProposal(initial);setStatus("idle");}}>Propose another challenge</button></div></div>}
                {(status==="email" || status==="uncertain" || status==="error") && <div className="research-result research-result-email" ref={result} role="status" tabIndex={-1}>
                  <strong>{status==="email"?"Your proposal is ready to send.":status==="uncertain"?"Receipt could not be confirmed.":"The proposal has not been confirmed."}</strong>
                  <p>{status==="email"?"Open your email app, review the draft and send it. Nothing has been sent yet.":prepared?"Your brief is preserved. Review it and use the email option if needed.":"Please complete the required fields, without using only spaces."}</p>
                  {prepared && <><div className="research-result-actions"><a className="research-primary" href={mail}>Open email draft</a><button className="research-secondary" type="button" onClick={copyBrief}><Copy size={15}/>{copied?"Copied":"Copy proposal"}</button></div>{copyFailed && <p>Clipboard access was unavailable. Select and copy the text below.</p>}<details open={copyFailed ? true : undefined}><summary>Review prepared proposal</summary><textarea readOnly rows={6} value={prepared} aria-label="Prepared research proposal"/></details></>}
                </div>}
              </form>
            </div>
          </section>
        </main>
        <CinematicScene id="connect" footer><Footer compact/></CinematicScene>
      </CinematicJourney>
    </div>
  </>;
}
