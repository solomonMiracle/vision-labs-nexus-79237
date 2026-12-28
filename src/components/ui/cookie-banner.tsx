import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./dialog";
import { Switch } from "./switch";
import { ConsentPersistence, CookieConsent, CONSENT_CHANGED, CONSENT_DAYS, CONSENT_KEY, OPEN_COOKIE_SETTINGS, clearUnconsentedPreferences, getCookieConsent, setCookieConsent } from "@/lib/cookie-consent";
import "./cookie-privacy.css";

export const CookieBanner = () => {
  const [consent, setConsent] = useState<CookieConsent | null>(() => getCookieConsent());
  const [settings, setSettings] = useState(false);
  const [preferences, setPreferences] = useState(false);
  const [persistence, setPersistence] = useState<ConsentPersistence>("persistent");
  const [message, setMessage] = useState("");
  const previousFocus = useRef<HTMLElement | null>(null);
  const manageButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    clearUnconsentedPreferences();
    const sync = () => { setConsent(getCookieConsent()); clearUnconsentedPreferences(); };
    const open = () => {
      previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setPreferences(getCookieConsent()?.preferences === true);
      setSettings(true);
    };
    const storage = (e: StorageEvent) => {
      if (e.key === CONSENT_KEY || e.key === null) sync();
    };
    const onFocus = () => sync();
    window.addEventListener(CONSENT_CHANGED, sync);
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    window.addEventListener("storage", storage);
    window.addEventListener("focus", onFocus);
    // Expiration is checked again on focus and while the page remains open.
    const timer = window.setInterval(onFocus, 60000);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, sync);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
      window.removeEventListener("storage", storage);
      window.removeEventListener("focus", onFocus);
      window.clearInterval(timer);
    };
  }, []);

  function choose(allowPreferences: boolean) {
    const saved = setCookieConsent(allowPreferences);
    setPersistence(saved);
    setConsent(getCookieConsent());
    setSettings(false);
    setMessage(saved === "persistent" ? "Cookie preferences saved." : saved === "session" ? "Your choice is saved for this browser session." : "Your choice applies to this visit because browser storage is unavailable.");
  }
  function openSettings() {
    previousFocus.current = manageButton.current;
    setPreferences(consent?.preferences === true);
    setSettings(true);
  }
  const showBanner = !settings && !consent;

  return <>
    <div className="sr-only" role="status" aria-live="polite">{message}</div>
    {showBanner && (
      <section className="vm-cookie-notice" aria-labelledby="vm-cookie-heading">
        <div className="vm-cookie-notice-copy">
          <div className="vm-cookie-icon"><ShieldCheck size={22} strokeWidth={1.7} aria-hidden="true" /></div>
          <div>
            <h2 id="vm-cookie-heading">Your privacy choices</h2>
            <p>We use essential browser storage and optional storage to remember your voice assistant preference. Choose what you allow.</p>
            <Link to="/cookies" className="vm-cookie-text-link">Cookie Policy</Link>
          </div>
        </div>
        <div className="vm-cookie-actions">
          <div className="vm-cookie-action-row">
            <button type="button" className="vm-cookie-button" onClick={() => choose(false)}>Reject optional</button>
            <button type="button" className="vm-cookie-button" onClick={() => choose(true)}>Accept all</button>
          </div>
          <button ref={manageButton} type="button" className="vm-cookie-text-link vm-cookie-manage" onClick={openSettings}>Manage preferences</button>
        </div>
      </section>
    )}
    <Dialog open={settings} onOpenChange={setSettings}>
      <DialogContent
        className="vm-cookie-dialog !w-[calc(100%-1.5rem)] sm:!max-w-[600px] !p-0 !gap-0"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          requestAnimationFrame(() => {
            const target = previousFocus.current?.isConnected ? previousFocus.current : manageButton.current;
            if (target) target.focus();
          });
        }}
      >
        <div className="vm-cookie-dialog-head">
          <div className="vm-cookie-icon"><ShieldCheck size={22} strokeWidth={1.7} aria-hidden="true" /></div>
          <DialogTitle className="!text-2xl font-display !font-semibold">Cookie preferences</DialogTitle>
          <DialogDescription className="!text-base">Choose which optional storage you allow. Essential storage keeps requested services working. You can change your choice at any time.</DialogDescription>
        </div>
        <div className="vm-cookie-categories">
          <div className="vm-cookie-category">
            <div><h3>Essential</h3><p>Remembers your privacy choice and maintains a sign-in session when you use authenticated features.</p></div>
            <span className="vm-cookie-always">Always active</span>
          </div>
          <div className="vm-cookie-category">
            <div><h3 id="vm-preference-label">Preferences</h3><p id="vm-preference-description">Remembers your selected voice assistant provider across visits.</p></div>
            <Switch checked={preferences} onCheckedChange={setPreferences} aria-labelledby="vm-preference-label" aria-describedby="vm-preference-description" />
          </div>
          <div className="vm-cookie-category">
            <div><h3>Analytics</h3><p>No website analytics storage is currently configured.</p></div>
            <span className="vm-cookie-inactive">Not in use</span>
          </div>
          <div className="vm-cookie-category">
            <div><h3>Advertising</h3><p>No advertising or cross-site marketing trackers are configured in this app.</p></div>
            <span className="vm-cookie-inactive">Not in use</span>
          </div>
        </div>
        <div className="vm-cookie-dialog-foot">
          <p>Your choice is remembered for {CONSENT_DAYS} days where browser storage is available. <Link className="vm-cookie-text-link" onClick={() => setSettings(false)} to="/cookies">Read the Cookie Policy.</Link></p>
          {persistence !== "persistent" && <p role="status">{persistence === "session" ? "Your previous choice is saved for this browser session." : "Your browser could not save the previous choice. Preferences apply to this visit only."}</p>}
          <div className="vm-cookie-action-row">
            <button type="button" className="vm-cookie-button" onClick={() => choose(false)}>Reject optional</button>
            <button type="button" className="vm-cookie-button" onClick={() => choose(true)}>Accept all</button>
          </div>
          <button type="button" className="vm-cookie-button vm-cookie-save" onClick={() => choose(preferences)}>Save preferences</button>
        </div>
      </DialogContent>
    </Dialog>
  </>;
};
