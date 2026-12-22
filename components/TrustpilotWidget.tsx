"use client";

import Script from "next/script";
import { useEffect, useRef, type ReactNode } from "react";
import { useConsentFor } from "@/components/CookieConsent";

/**
 * Trustpilot's official Review Collector TrustBox ("Review us on Trustpilot").
 * It is the one widget on the free plan, and it shows no score, stars or
 * review count. Never swap in a hand-made badge: Trustpilot only allows
 * its brand, ratings and reviews through official widgets (their notice to
 * us, 14 Dec 2026). A rating TrustBox needs a paid plan.
 *
 * It loads only when BOTH are true:
 *  - NEXT_PUBLIC_TRUSTPILOT_BUSINESS_UNIT_ID is set (find it in Trustpilot
 *    Business → Integrations → TrustBox; it's the data-businessunit-id), and
 *  - the visitor allowed the "Reviews widget" cookie category (Trustpilot's
 *    script sets its own cookies).
 * Otherwise `fallback` (a plain link to the Trustpilot profile) renders.
 */
const BUSINESS_UNIT_ID = process.env.NEXT_PUBLIC_TRUSTPILOT_BUSINESS_UNIT_ID;
/** "Review Collector" TrustBox template: free on every Trustpilot plan. */
const TEMPLATE_ID = "56278e9abfbbba0bdcd568bc";

declare global {
  interface Window {
    Trustpilot?: { loadFromElement: (el: HTMLElement, force?: boolean) => void };
  }
}

export default function TrustpilotWidget({
  fallback,
  theme = "dark",
}: {
  fallback: ReactNode;
  theme?: "light" | "dark";
}) {
  const allowed = useConsentFor("reviews");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (allowed && ref.current && window.Trustpilot) {
      window.Trustpilot.loadFromElement(ref.current, true);
    }
  }, [allowed]);

  if (!BUSINESS_UNIT_ID || !allowed) return <>{fallback}</>;

  return (
    <>
      <Script
        src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
        strategy="afterInteractive"
        onLoad={() => ref.current && window.Trustpilot?.loadFromElement(ref.current, true)}
      />
      <div
        ref={ref}
        className="trustpilot-widget"
        data-locale="en-GB"
        data-template-id={TEMPLATE_ID}
        data-businessunit-id={BUSINESS_UNIT_ID}
        data-style-height="52px"
        data-style-width="100%"
        data-theme={theme}
      >
        <a href="https://uk.trustpilot.com/review/wickettravel.com" target="_blank" rel="noopener noreferrer">
          Review us on Trustpilot
        </a>
      </div>
    </>
  );
}
