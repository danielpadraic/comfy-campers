import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Rental terms for Comfy Campers in Nampa, Idaho, including how reservations work and how text messages are handled.",
};

const linkClass = "font-bold text-forest underline decoration-amber/60 underline-offset-4";

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comfy Campers"
        title="Terms and conditions"
        lede="How reservations, pickup, and text messages work. Last updated December 5, 2026."
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 text-base leading-7 text-ink-soft sm:px-6 sm:text-lg">
        <section>
          <h2 className="font-display text-3xl text-forest">Who we are</h2>
          <p className="mt-4">
            Comfy Campers rents trailers from {site.address}. You can call{" "}
            <a href={site.phoneHref} className={linkClass}>
              {site.phone}
            </a>{" "}
            or email{" "}
            <a href={site.emailHref} className={linkClass}>
              {site.email}
            </a>
            . Shop hours are {site.hours}. {site.hoursNote}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">Reservations</h2>
          <p className="mt-4">
            Sending a form or leaving a message does not hold a trailer. Tell us your dates and
            whether you want to stay on-site or take the trailer on the road. If you are towing
            it, tell us about the truck too. The daily, weekly, and monthly prices on each trailer
            page are starting on-site rates. On-the-road rates are three times those on-site rates.
          </p>
          <p className="mt-4">A security deposit is required. We will tell you the amount when we confirm the reservation.</p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">Pickup</h2>
          <p className="mt-4">
            Pickup is at{" "}
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {site.address}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            , during the hours above.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">Using the site</h2>
          <p className="mt-4">
            Use the site for lawful purposes, and give us information that is accurate when you
            ask about a trailer.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">Text messages</h2>
          <p className="mt-4">
            If you give us a mobile number on a form, Comfy Campers may text you about that
            trailer inquiry. You can call {site.phone} without opting in to texts. Agreeing to
            texts is not a condition of renting a trailer.
          </p>
          <p className="mt-4">Message frequency varies. Message and data rates may apply.</p>
          <p className="mt-4">
            Reply STOP to cancel. Reply HELP for help. You can also email{" "}
            <a href={site.emailHref} className={linkClass}>
              {site.email}
            </a>{" "}
            or call {site.phone}. After you opt out, we may send one confirmation text.
          </p>
          <p className="mt-4">
            Wireless carriers are not liable for delayed or undelivered messages. Mobile numbers
            and text-message consent are not shared with third parties or affiliates for their
            marketing. See the{" "}
            <Link href="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">No online payment yet</h2>
          <p className="mt-4">
            Submitting a form does not take a payment and does not guarantee a trailer is free.
            We confirm the dates with you directly.
          </p>
        </section>
      </article>
    </>
  );
}
