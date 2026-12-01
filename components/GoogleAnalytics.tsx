"use client";

import { useEffect } from "react";

/**
 * Loads Google Analytics (gtag.js) ONLY after the user has accepted
 * cookies — never before consent, matching the example-site pattern.
 *
 * - Returning visitor with `hw-cookie-consent` = "accepted" in
 *   localStorage: GA loads on mount. The consent-default script in
 *   app/layout.tsx has already re-granted consent for them, queued in
 *   the dataLayer, so the load honours it.
 * - New visitor: nothing loads until they click Accept in the cookie
 *   banner, which dispatches `hw:consent-accepted`.
 * - Reject (or no choice yet): this component never injects the script,
 *   so no analytics request is made at all.
 * - AdSense is NOT gated here — its script stays unconditional in
 *   app/layout.tsx, as before.
 *
 * Loading is guarded so the script is injected at most once per page.
 */
let gaLoaded = false;

function loadGoogleAnalytics(measurementId: string) {
  if (gaLoaded) return;
  if (typeof document !== "undefined" && document.getElementById("ga-gtag-script")) {
    gaLoaded = true;
    return;
  }
  gaLoaded = true;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  const script = document.createElement("script");
  script.id = "ga-gtag-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.onload = () => {
    // `gtag` here is the shim defined by the consent-default script in
    // layout.tsx; once gtag.js has loaded it forwards to real GA.
    if (typeof gtag === "function") {
      gtag("js", new Date());
      gtag("config", measurementId);
    }
  };
  document.head.appendChild(script);
}

export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("hw-cookie-consent");
    } catch {
      stored = null;
    }
    if (stored === "accepted") loadGoogleAnalytics(measurementId);
    const onAccepted = () => loadGoogleAnalytics(measurementId);
    window.addEventListener("hw:consent-accepted", onAccepted);
    return () => {
      window.removeEventListener("hw:consent-accepted", onAccepted);
    };
  }, [measurementId]);

  return null;
}
