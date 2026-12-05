import type { Metadata } from "next";
import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";
import { MapCard } from "@/components/MapCard";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call Comfy Campers at (208) 703-5309 or visit 8255 Ustick Rd, Nampa, ID 83687. Open 8 a.m. to 8 p.m. daily.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="We're around"
        title="Contact"
        lede="Tell us if you want to stay on the lot or take a trailer on the road. Dates, a truck, or which unit fits — send a note or call."
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div className="flex flex-col gap-6 lg:col-start-2">
          <ContactDetails />
          <MapCard />
        </div>
        <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_10px_30px_rgb(27_67_50/0.06)] sm:p-8 lg:col-start-1 lg:row-start-1">
          <h2 id="contact-form-heading" className="font-display text-3xl text-forest">
            Send a message
          </h2>
          <div className="mt-5">
            <ContactForm labelledBy="contact-form-heading" />
          </div>
        </div>
      </div>
    </>
  );
}
