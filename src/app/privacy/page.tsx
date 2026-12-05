import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "A full privacy policy for Comfy Campers will be posted before online payments go live.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Placeholder"
        title="Privacy"
        lede="A full privacy policy will be posted here before we turn on online payments."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-dashed border-forest/25 bg-white p-6 sm:p-8">
          <p className="text-pretty text-lg leading-relaxed text-ink-soft">
            We&apos;ll publish the full policy on this page before Stripe payments go live. Right
            now, if you write to us through a form, we use your name, email, phone, and message
            only to answer you.
          </p>
          <p className="mt-5 text-base leading-7 text-ink">
            Questions about that? Email{" "}
            <a
              href={site.emailHref}
              className="font-bold break-words text-forest underline underline-offset-4"
            >
              {site.email}
            </a>{" "}
            or call{" "}
            <a href={site.phoneHref} className="font-bold text-forest underline underline-offset-4">
              {site.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </>
  );
}
