import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TrailerBrowser } from "@/components/TrailerBrowser";
import { trailers } from "@/data/trailers";

export const metadata: Metadata = {
  title: "Trailers",
  description:
    "Browse Comfy Campers trailers in Nampa. Each one can be stayed in on-site or towed. On-the-road rates are three times the on-site price.",
};

export default function TrailersPage() {
  return (
    <>
      <PageHeader
        eyebrow="The fleet"
        title="Trailers"
        lede="Three trailers. Each card shows a Stay On-Site rate and a Take On the Road rate. The road price is three times the on-site price. Filter by sleeps, type, or the on-site nightly rate."
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <TrailerBrowser trailers={trailers} />
      </div>
    </>
  );
}
