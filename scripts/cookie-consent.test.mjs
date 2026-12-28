import assert from "node:assert/strict";
import test from "node:test";

let moduleId = 0;
const load = () => import(`../src/lib/cookie-consent.ts?case=${++moduleId}`);

function storage(mode = "ok") {
  const items = new Map();
  return {
    getItem(key) { if (mode === "blocked") throw Error("storage blocked"); return items.get(key) ?? null; },
    setItem(key, value) { if (mode === "blocked") throw Error("storage blocked"); if (mode !== "silent") items.set(key, String(value)); },
    removeItem(key) { if (mode === "blocked") throw Error("storage blocked"); items.delete(key); },
    items,
  };
}

function browser({local = "ok", session = "ok", cookie = "ok"} = {}) {
  const target = new EventTarget();
  target.localStorage = storage(local);
  target.sessionStorage = storage(session);
  target.location = { protocol: "https:" };
  const cookies = new Map();
  const doc = {};
  Object.defineProperty(doc, "cookie", {
    get() { if (cookie === "blocked") throw Error("cookies blocked"); return [...cookies.entries()].map(([key, value]) => `${key}=${value}`).join("; "); },
    set(value) {
      if (cookie === "blocked") throw Error("cookies blocked");
      if (cookie === "silent") return;
      const first = value.split(";")[0];
      const eq = first.indexOf("=");
      cookies.set(first.slice(0, eq), first.slice(eq + 1));
    },
  });
  globalThis.window = target;
  globalThis.document = doc;
  return {target, cookies};
}

test("accept and reject both survive navigation, reload, and reopening preferences", async () => {
  const {target} = browser();
  let consent = await load();
  assert.equal(consent.getCookieConsent(), null);
  let events = 0;
  target.addEventListener(consent.CONSENT_CHANGED, () => events++);
  assert.equal(consent.setCookieConsent(true), "persistent");
  assert.equal(consent.getCookieConsent()?.preferences, true);
  consent.saveVoicePreference("openai");
  assert.equal(consent.readVoicePreference(), "openai");
  consent = await load();
  assert.equal(consent.getCookieConsent()?.preferences, true);
  assert.equal(consent.setCookieConsent(false), "persistent");
  assert.equal(consent.getCookieConsent()?.preferences, false);
  assert.equal(target.localStorage.getItem("voiceProvider"), null);
  consent = await load();
  assert.equal(consent.getCookieConsent()?.preferences, false);
  assert.equal(consent.readVoicePreference(), "deepgram");
  consent.saveVoicePreference("openai");
  assert.equal(target.localStorage.getItem("voiceProvider"), null);
  assert.equal(events, 2);
});

test("existing valid version 2 selections are preserved", async () => {
  const {target} = browser();
  const now = Date.now() - 50;
  target.localStorage.setItem("cookie-consent", JSON.stringify({version:2, necessary:true, preferences:false, savedAt:now, expiresAt:now+90*86400000}));
  assert.equal((await load()).getCookieConsent()?.preferences, false);
});

test("blocked or silent local storage uses verified persistent cookie", async () => {
  for (const local of ["blocked", "silent"]) {
    browser({local});
    let consent = await load();
    assert.equal(consent.setCookieConsent(false), "persistent");
    consent = await load();
    assert.equal(consent.getCookieConsent()?.preferences, false);
    assert.equal(consent.setCookieConsent(true), "persistent");
    assert.equal((await load()).getCookieConsent()?.preferences, true);
  }
});

test("blocked persistent storage uses verified session fallback", async () => {
  browser({local:"blocked", cookie:"silent"});
  let consent = await load();
  assert.equal(consent.setCookieConsent(false), "session");
  assert.equal((await load()).getCookieConsent()?.preferences, false);
});

test("fully blocked storage retains both choices while the page is open", async () => {
  browser({local:"blocked", cookie:"blocked", session:"blocked"});
  const consent = await load();
  assert.equal(consent.setCookieConsent(true), "memory");
  assert.equal(consent.getCookieConsent()?.preferences, true);
  assert.equal(consent.setCookieConsent(false), "memory");
  assert.equal(consent.getCookieConsent()?.preferences, false);
  assert.equal((await load()).getCookieConsent(), null);
});

test("expired or malformed consent prompts anew", async () => {
  const {target} = browser();
  const then = Date.now() - 91*86400000;
  target.localStorage.setItem("cookie-consent", JSON.stringify({version:2,necessary:true,preferences:true,savedAt:then,expiresAt:then+90*86400000}));
  assert.equal((await load()).getCookieConsent(), null);
  target.localStorage.setItem("cookie-consent", "broken");
  assert.equal((await load()).getCookieConsent(), null);
});

test("newer rejection beats stale acceptance and same-time replacement", async () => {
  const {target} = browser();
  let consent = await load();
  consent.setCookieConsent(true);
  const stale = target.localStorage.getItem("cookie-consent");
  consent.setCookieConsent(false);
  target.localStorage.setItem("cookie-consent", stale);
  consent = await load();
  assert.equal(consent.getCookieConsent()?.preferences, false);
});
