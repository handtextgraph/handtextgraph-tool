"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "hw-cookie-consent";

/**
 * Cookie banner, mirroring the example-site pattern (fixed bottom bar,
 * Accept / Reject, choice in localStorage, analytics gated on Accept):
 * - Full-width fixed bar at the bottom of the viewport, white with a
 *   top border; text left, buttons right on desktop.
 * - Rendered in the HTML from the start with the `hidden` attribute and
 *   revealed by JS only when no choice is stored, so first-visit users
 *   see it and returning users never do.
 * - While visible, `body.cookie-banner-visible` adds bottom padding so
 *   no page content (e.g. the footer) is hidden behind the banner.
 * - Accept stores "accepted" and fires `hw:consent-accepted`, which the
 *   GA loader listens for; Reject stores "declined" and loads nothing.
 * - The stored key/value are unchanged from the previous implementation,
 *   so existing users' choices keep being respected.
 */
function pushConsent(granted: boolean) {
  const win = window as unknown as {
    dataLayer?: unknown[];
  };
  win.dataLayer = win.dataLayer || [];
  const state = granted ? "granted" : "denied";
  (win.dataLayer as unknown[]).push([
    "consent",
    "update",
    {
      ad_storage: state,
      analytics_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    },
  ]);
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (!stored) setVisible(true);
    const show = () => setVisible(true);
    window.addEventListener("hw:show-cookie-banner", show);
    return () => {
      window.removeEventListener("hw:show-cookie-banner", show);
    };
  }, []);

  // Keep page content clear of the fixed banner while it is shown.
  useEffect(() => {
    document.body.classList.toggle("cookie-banner-visible", visible);
    return () => {
      document.body.classList.remove("cookie-banner-visible");
    };
  }, [visible]);

  const choose = useCallback((granted: boolean) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, granted ? "accepted" : "declined");
    } catch {
      // storage unavailable; still apply for this session
    }
    pushConsent(granted);
    if (granted) {
      // The GA loader (components/GoogleAnalytics.tsx) loads gtag.js only
      // when it hears this — analytics never loads before an Accept.
      window.dispatchEvent(new Event("hw:consent-accepted"));
    }
    setVisible(false);
  }, []);

  return (
    <>
      <style>{`
        .cookie-banner[hidden] { display: none; }
        body.cookie-banner-visible { padding-bottom: 10rem; }
        @media (min-width: 768px) {
          body.cookie-banner-visible { padding-bottom: 5.5rem; }
        }
        @media print {
          .cookie-banner { display: none !important; }
        }
      `}</style>
      <div
        role="dialog"
        aria-live="polite"
        aria-label="Cookie notice"
        hidden={!visible}
        className="cookie-banner fixed inset-x-0 bottom-0 z-50 border-t border-blue-200 bg-white shadow-[0_-8px_24px_rgba(15,23,42,0.10)]"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6">
          <p className="text-sm leading-6 text-slate-700">
            This website uses cookies for analytics. The handwriting converter works exactly the
            same whether you accept or reject. You can change your choice anytime from{" "}
            &ldquo;Cookie Settings&rdquo; in the footer. Read our{" "}
            <Link href="/privacy-policy" className="font-medium text-blue-700 underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              onClick={() => choose(true)}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose(false)}
              className="rounded-lg border border-blue-300 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
