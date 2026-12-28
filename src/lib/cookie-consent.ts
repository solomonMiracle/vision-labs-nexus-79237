/** Consent for storage controlled by the website, not the hosting platform. */
export const CONSENT_KEY = "cookie-consent";
const CONSENT_COOKIE = "vm_cookie_consent";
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
export type ConsentPersistence = "persistent" | "session" | "memory";
let memoryConsent: CookieConsent | null = null;

function parseConsent(raw: string | null): CookieConsent | null {
  if (!raw) return null;
  try {
    const entry = JSON.parse(raw);
    if (entry?.version === 2 && entry.necessary === true &&
        typeof entry.preferences === "boolean" &&
        Number.isFinite(entry.savedAt) && Number.isFinite(entry.expiresAt) &&
        entry.expiresAt === entry.savedAt + LIFETIME &&
        entry.savedAt <= Date.now() + 300000 && entry.expiresAt > Date.now()) return entry;
  } catch { /* malformed or outdated record */ }
  return null;
}

function readStorage(kind: "localStorage" | "sessionStorage"): string | null {
  try { return window[kind].getItem(CONSENT_KEY); } catch { return null; }
}

function readConsentCookie(): string | null {
  try {
    const item = document.cookie.split(";").map(part => part.trim()).find(part => part.startsWith(CONSENT_COOKIE + "="));
    return item ? decodeURIComponent(item.slice(CONSENT_COOKIE.length + 1)) : null;
  } catch { return null; }
}

/** Latest valid choice wins, including a new opt-out when an older store is read-only. */
export function getCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  const candidates = [
    memoryConsent && memoryConsent.expiresAt > Date.now() ? memoryConsent : null,
    parseConsent(readStorage("localStorage")),
    parseConsent(readConsentCookie()),
    parseConsent(readStorage("sessionStorage")),
  ].filter((entry): entry is CookieConsent => entry !== null);
  candidates.sort((a, b) => b.savedAt - a.savedAt || Number(a.preferences) - Number(b.preferences));
  memoryConsent = candidates[0] ?? null;
  return memoryConsent;
}

function writeStorage(kind: "localStorage" | "sessionStorage", raw: string): boolean {
  try {
    window[kind].setItem(CONSENT_KEY, raw);
    return window[kind].getItem(CONSENT_KEY) === raw;
  } catch { return false; }
}

function writeConsentCookie(raw: string, expiresAt: number): boolean {
  try {
    const maxAge = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(raw)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
    return readConsentCookie() === raw;
  } catch { return false; }
}

export function clearUnconsentedPreferences() {
  if (getCookieConsent()?.preferences !== true) {
    try { window.localStorage.removeItem(VOICE_KEY); } catch { /* blocked storage */ }
  }
}

export function setCookieConsent(preferences: boolean): ConsentPersistence {
  // A replacement must outrank all older records, even when choices are made
  // in quick succession or one storage backend is temporarily unavailable.
  const previous = getCookieConsent();
  const savedAt = Math.max(Date.now(), (previous?.savedAt ?? 0) + 1);
  const entry: CookieConsent = { version: 2, necessary: true, preferences, savedAt, expiresAt: savedAt + LIFETIME };
  memoryConsent = entry;
  const raw = JSON.stringify(entry);
  const localSaved = writeStorage("localStorage", raw);
  const cookieSaved = writeConsentCookie(raw, entry.expiresAt);
  const sessionSaved = writeStorage("sessionStorage", raw);
  if (!preferences) {
    try { window.localStorage.removeItem(VOICE_KEY); } catch { /* blocked storage */ }
  }
  window.dispatchEvent(new Event(CONSENT_CHANGED));
  return localSaved || cookieSaved ? "persistent" : sessionSaved ? "session" : "memory";
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

export function readVoicePreference(): "deepgram" | "openai" {
  if (getCookieConsent()?.preferences !== true) return "deepgram";
  try { return window.localStorage.getItem(VOICE_KEY) === "openai" ? "openai" : "deepgram"; }
  catch { return "deepgram"; }
}

export function saveVoicePreference(value: "deepgram" | "openai") {
  if (getCookieConsent()?.preferences !== true) return;
  try { window.localStorage.setItem(VOICE_KEY, value); } catch { /* selection still works in memory */ }
}
