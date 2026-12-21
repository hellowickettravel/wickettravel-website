import { ExternalLink } from "lucide-react";
import { BUSINESS } from "@/lib/seo";
import TrustpilotWidget from "@/components/TrustpilotWidget";

/**
 * Homepage reviews: a plain-text pointer to our Trustpilot profile, plus
 * Trustpilot's own Review Collector TrustBox when it can load.
 *
 * WHY THERE ARE NO STARS, SCORE OR REVIEWS HERE. On 14 Dec 2026 Trustpilot's
 * brand team asked us to remove the "unofficial widget, TrustScore, star
 * rating or review count" from the homepage. This section used to repost
 * reviews from our profile on Trustpilot-green star boxes with a score card,
 * which is exactly that. Trustpilot's rule is that ratings, stars and reviews
 * may only appear through official widgets from the business account's
 * "Share & promote" section, and the free plan's only widget is the Review
 * Collector. So: no copied reviews, no star graphics, no TrustScore, no
 * "Excellent" label, no review count and no imitation of Trustpilot's logo
 * anywhere on the site. A plain-text link to the profile is fine. If the
 * business later moves to a paid plan, show reviews with an official
 * TrustBox, never a hand-made one.
 */

const TRUSTPILOT_URL =
  BUSINESS.sameAs.find((url) => url.includes("trustpilot.com")) ??
  "https://www.trustpilot.com/review/wickettravel.com";

export default function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="py-16 md:py-24">
      <div className="container-page">
        <div className="card mx-auto flex max-w-4xl flex-col items-start gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 id="reviews-title" className="t-h2 text-balance text-primary-800">
              What our travellers say
            </h2>
            <p className="t-body-lg mt-4 text-pretty text-text-secondary">
              Our customers review us on Trustpilot: the fares, the late-night
              WhatsApp replies and the help when plans change. Read them there,
              in full and unedited.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col items-start gap-4 sm:w-auto">
            <a
              href={TRUSTPILOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary h-12 gap-2 px-6"
            >
              Read our reviews on Trustpilot
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {/* Trustpilot's official Review Collector ("Review us on
                Trustpilot"): free on every plan. Renders only with the
                business unit ID set and reviews-widget consent. */}
            <div className="w-full min-w-[240px]">
              <TrustpilotWidget theme="light" fallback={null} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
