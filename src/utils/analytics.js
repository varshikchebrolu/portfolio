import { track } from "@vercel/analytics";
import posthog from "posthog-js";

// Detailed event tracking on top of basic Vercel Web Analytics page views.
//
// How tagged links work: share links like
//   https://varshikchebrolu.com/?utm_source=office-hours&utm_medium=referral&utm_campaign=application
// On landing we capture the utm_* params, fire a "landing" event carrying
// them, and keep them in sessionStorage so every later event in the same
// visit (resume_view, article_view, ...) is tagged with the same source.
// That is how a visit can be attributed to a specific application/referral.
//
// Note: Vercel custom events are a Pro-plan feature; on Hobby they are
// dropped server-side. These calls are guarded so they never break the UI
// either way, and they start recording automatically if the plan changes.

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"];
const STORAGE_KEY = "vc_utm";

function readStoredUtm() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

// Fire a custom event. Never throws.
export function trackEvent(name, properties = {}) {
  const props = { ...readStoredUtm(), ...properties };
  try {
    posthog.capture(name, props);
  } catch (e) {
    // PostHog not initialised (missing config) — never break the page.
  }
  try {
    if (typeof track !== "function") return;
    track(name, props);
  } catch (e) {
    // Analytics must never break the page.
  }
}

// Send a structured log record to PostHog Logs. Only lines emitted through
// this helper are exported (console output is not captured). Never throws.
// Do not pass secrets, form contents or user data in attributes.
export function logToPostHog(level, message, attributes = {}) {
  try {
    if (posthog.logger && typeof posthog.logger[level] === "function") {
      posthog.logger[level](message, attributes);
    }
  } catch (e) {
    // Logging must never break the page.
  }
}

// Call once on app load: capture utm_* params from the landing URL.
export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = {};
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) utm[key] = value.slice(0, 100);
    });
    if (Object.keys(utm).length === 0) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utm));
    } catch (e) {
      // sessionStorage unavailable (private mode etc.) — landing event
      // below still carries the params.
    }
    trackEvent("landing", { path: window.location.pathname });
    logToPostHog("info", "tagged landing captured", { path: window.location.pathname });
  } catch (e) {
    // Never break the page for analytics.
  }
}
