import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Rental terms for Comfy Campers will be posted here before online booking opens.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Placeholder"
        title="Rental terms"
        lede="The full rental agreement will live on this page. It isn't written up here yet."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-dashed border-forest/25 bg-white p-6 sm:p-8">
          <p className="text-pretty text-lg leading-relaxed text-ink-soft">
            The full rental terms will be posted here before online booking opens. If you are
            reserving a trailer now, call or email and we&apos;ll send the current agreement.
          </p>
          <p className="mt-5 text-base leading-7 text-ink">
            Call{" "}
            <a href={site.phoneHref} className="font-bold text-forest underline underline-offset-4">
              {site.phone}
            </a>{" "}
            or email{" "}
            <a
              href={site.emailHref}
              className="font-bold break-words text-forest underline underline-offset-4"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </>
  );
}
