import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TrailerBrowser } from "@/components/TrailerBrowser";
import { trailers } from "@/data/trailers";

export const metadata: Metadata = {
  title: "Trailers",
  description:
    "Browse Comfy Campers trailers in Nampa. A bunkhouse and two fifth-wheel toy haulers, with nightly, weekly, and monthly rates.",
};

export default function TrailersPage() {
  return (
    <>
      <PageHeader
        eyebrow="The fleet"
        title="Trailers"
        lede="Three trailers in Nampa: a bunkhouse and two fifth-wheel toy haulers. Filter by sleeps, type, or nightly price."
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <TrailerBrowser trailers={trailers} />
      </div>
    </>
  );
}
