import type { Metadata } from "next";
import Link from "next/link";
import { ContactDetails } from "@/components/ContactDetails";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { amberButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Comfy Campers is a family-owned trailer rental business in Nampa, Idaho, run by Idaho natives.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nampa, Idaho"
        title="About Comfy Campers"
        lede="A family lot on Ustick Road. We rent trailers because we grew up using them."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
        <div className="max-w-2xl">
          <p className="text-pretty text-lg leading-relaxed text-ink-soft">{site.about}</p>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
            Pickup is at {site.address}. Call ahead and we&apos;ll have the trailer pulled up so
            you can walk through it before you leave the lot. If you haven&apos;t towed much,
            say so. We&apos;d rather spend a few minutes on the hitch than have you sort it out
            in the driveway.
          </p>
          <Link href="/trailers" className={`${amberButtonClass} mt-8`}>
            Browse Trailers
          </Link>
        </div>
        <div>
          <h2 className="font-display text-3xl text-forest">Visit or call</h2>
          <div className="mt-4">
            <ContactDetails />
          </div>
        </div>
      </div>
    </>
  );
}
