import { AboutSnippet } from "@/components/AboutSnippet";
import { ContactStrip } from "@/components/ContactStrip";
import { FeaturedTrailers } from "@/components/FeaturedTrailers";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSnippet />
      <FeaturedTrailers />
      <HowItWorks />
      <WhyChooseUs />
      <ContactStrip />
    </>
  );
}
