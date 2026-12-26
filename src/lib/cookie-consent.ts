/** Consent for storage controlled by the website, not the hosting platform. */
export const CONSENT_KEY = "cookie-consent";
export const CONSENT_CHANGED = "vizionminds:cookie-consent-changed";
export const OPEN_COOKIE_SETTINGS = "vizionminds:open-cookie-settings";
export const CONSENT_DAYS = 90;
const LIFETIME = CONSENT_DAYS * 24 * 60 * 60 * 1000;
const VOICE_KEY = "voiceProvider";

export type CookieConsent = {
  version: 2;
  necessary: true;
  preferences: boolean;
  savedAt: number;
  expiresAt: number;
};
let memoryConsent: CookieConsent | null = null;
let memoryOnly = false;

export function getCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  if (memoryOnly) return memoryConsent && memoryConsent.expiresAt > Date.now() ? memoryConsent : null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    const entry = raw ? JSON.parse(raw) : null;
    if (entry?.version === 2 && entry.necessary === true &&
        typeof entry.preferences === "boolean" &&
        Number.isFinite(entry.savedAt) && Number.isFinite(entry.expiresAt) &&
        entry.expiresAt === entry.savedAt + LIFETIME &&
        entry.savedAt <= Date.now() && entry.expiresAt > Date.now()) return entry;
    memoryConsent = null;
    return null;
  } catch {
    return memoryConsent && memoryConsent.expiresAt > Date.now() ? memoryConsent : null;
  }
}

export function clearUnconsentedPreferences() {
  if (getCookieConsent()?.preferences !== true) {
    try { localStorage.removeItem(VOICE_KEY); } catch { /* blocked storage */ }
  }
}

export function setCookieConsent(preferences: boolean) {
  const savedAt = Date.now();
  const entry: CookieConsent = { version: 2, necessary: true, preferences, savedAt, expiresAt: savedAt + LIFETIME };
  memoryConsent = entry;
  let persisted = false;
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(entry));
    persisted = true;
  } catch { /* choice applies for the current page when storage is unavailable */ }
  memoryOnly = !persisted;
  if (!preferences) {
    try { localStorage.removeItem(VOICE_KEY); } catch { /* blocked storage */ }
  }
  window.dispatchEvent(new Event(CONSENT_CHANGED));
  return persisted;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

export function readVoicePreference(): "deepgram" | "openai" {
  if (getCookieConsent()?.preferences !== true) return "deepgram";
  try { return localStorage.getItem(VOICE_KEY) === "openai" ? "openai" : "deepgram"; }
  catch { return "deepgram"; }
}

export function saveVoicePreference(value: "deepgram" | "openai") {
  if (getCookieConsent()?.preferences !== true) return;
  try { localStorage.setItem(VOICE_KEY, value); } catch { /* selection still works in memory */ }
}
