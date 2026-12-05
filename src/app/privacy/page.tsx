import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Comfy Campers uses information you send us, including mobile numbers used for text messages.",
};

const linkClass = "font-bold text-forest underline decoration-amber/60 underline-offset-4";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comfy Campers"
        title="Privacy policy"
        lede="What we collect when you ask about a trailer, and how text messages are handled. Last updated December 5, 2026."
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 text-base leading-7 text-ink-soft sm:px-6 sm:text-lg">
        <p>
          This policy describes how Comfy Campers collects, uses, and protects information you
          send through comfycampersidaho.com or by phone, email, or text.
        </p>

        <section>
          <h2 className="font-display text-3xl text-forest">Information we collect</h2>
          <p className="mt-4">When you ask about a trailer, we may collect:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>The dates you have in mind</li>
            <li>Your message, including the tow vehicle if you tell us</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">How we use it</h2>
          <p className="mt-4">We use what you send so we can:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Answer your question</li>
            <li>Check whether a trailer is free for those dates</li>
            <li>Call, email, or text you about that inquiry</li>
          </ul>
          <p className="mt-4">
            We do not sell, rent, or share your personal information with third parties for
            marketing purposes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">SMS / text messaging</h2>
          <p className="mt-4">
            If you give us a mobile number on a form, Comfy Campers may text you about your
            trailer inquiry. Giving us the number is how you opt in. Consent is not a condition
            of renting a trailer.
          </p>
          <p className="mt-4">Message frequency varies. Message and data rates may apply.</p>
          <p className="mt-4">
            No mobile information will be shared with third parties or affiliates for marketing
            or promotional purposes. Text messaging originator opt-in data and consent will not
            be shared with any third parties. This includes your mobile number.
          </p>
          <p className="mt-4">
            Reply STOP to cancel texts. Reply HELP for help, or email{" "}
            <a href={site.emailHref} className={linkClass}>
              {site.email}
            </a>
            . You can also call {site.phone}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">Your choices</h2>
          <p className="mt-4">
            Email or call us if you want us to update or delete the information you sent.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">Contact</h2>
          <p className="mt-4">
            Questions about this policy: email{" "}
            <a href={site.emailHref} className={linkClass}>
              {site.email}
            </a>{" "}
            or call{" "}
            <a href={site.phoneHref} className={linkClass}>
              {site.phone}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-forest">Changes</h2>
          <p className="mt-4">
            If we change this policy, the new version will be posted on this page.
          </p>
        </section>
      </article>
    </>
  );
}
