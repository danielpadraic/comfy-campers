import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DualRates } from "@/components/DualRates";
import { IncludedFeatures } from "@/components/IncludedFeatures";
import { InquiryForm } from "@/components/InquiryForm";
import { TrailerArt } from "@/components/TrailerArt";
import { TrailerCard } from "@/components/TrailerCard";
import { site } from "@/data/site";
import { getTrailer, trailers } from "@/data/trailers";
import { formatMoney } from "@/lib/format";
import { roadRate } from "@/lib/rental-options";
import { weeklySavings } from "@/lib/trailers";
import { amberButtonClass } from "@/lib/ui";

type TrailerPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return trailers.map((trailer) => ({ slug: trailer.slug }));
}

export async function generateMetadata({ params }: TrailerPageProps): Promise<Metadata> {
  const { slug } = await params;
  const trailer = getTrailer(slug);
  if (!trailer) {
    notFound();
  }

  return {
    title: trailer.name,
    description: `${trailer.summary} Stay on-site from ${formatMoney(trailer.nightly)} a night, or take it on the road from ${formatMoney(roadRate(trailer.nightly))}.`,
  };
}

export default async function TrailerPage({ params }: TrailerPageProps) {
  const { slug } = await params;
  const trailer = getTrailer(slug);
  if (!trailer) {
    notFound();
  }

  const savings = weeklySavings(trailer);
  const others = trailers.filter((item) => item.slug !== trailer.slug).slice(0, 3);
  const specs = [
    { label: "Sleeps", value: trailer.sleepsLabel },
    { label: "Length", value: trailer.lengthLabel },
    { label: "Year", value: String(trailer.year) },
    { label: "Type", value: trailer.typeLabel },
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
        <Link href="/trailers" className="hover:text-forest">
          Trailers
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{trailer.name}</span>
      </nav>

      <div className="mt-4 overflow-hidden rounded-[1.75rem]">
        <TrailerArt art={trailer.art} className="aspect-[16/10] min-h-56 sm:aspect-[2/1]" />
      </div>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
        <div>
          <h1 className="text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
            {trailer.name}
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-soft">{trailer.summary}</p>
          <div className="mt-6">
            <DualRates
              nightly={trailer.nightly}
              weekly={trailer.weekly}
              monthly={trailer.monthly}
              layout="full"
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <p className="rounded-2xl bg-forest-soft px-4 py-3 text-sm leading-6 text-ink">
              <span className="font-bold text-forest">Stay On-Site. </span>
              The trailer stays at {site.address}. You stay in it. You don&apos;t need a truck.
            </p>
            <p className="rounded-2xl bg-amber-soft px-4 py-3 text-sm leading-6 text-ink">
              <span className="font-bold text-amber-deep">Take On the Road. </span>
              You tow it and travel with it. Those rates are three times the on-site price.
            </p>
          </div>
          <a href="#booking" className={`${amberButtonClass} mt-6 w-full lg:hidden`}>
            Ask about dates
          </a>
          <p className="mt-6 text-pretty text-base leading-7 text-ink-soft">{trailer.description}</p>

          <h2 className="mt-10 font-display text-3xl text-forest">Specs</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3">
            {specs.map((spec) => (
              <div key={spec.label} className="rounded-2xl bg-cream-dark px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  {spec.label}
                </dt>
                <dd className="mt-1 font-display text-2xl text-forest">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <IncludedFeatures features={trailer.features} />

          <h2 className="mt-10 font-display text-3xl text-forest">Before you book</h2>
          <dl className="mt-4 grid gap-3">
            <div className="rounded-2xl border border-line bg-white px-4 py-4">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
                Starting rates
              </dt>
              <dd className="mt-2 text-base leading-6 text-ink">
                <span className="block font-semibold">
                  On-site: {formatMoney(trailer.nightly)} / night · {formatMoney(trailer.weekly)}{" "}
                  / week · {formatMoney(trailer.monthly)} / month
                </span>
                <span className="mt-1 block font-semibold">
                  On the road: {formatMoney(roadRate(trailer.nightly))} / night ·{" "}
                  {formatMoney(roadRate(trailer.weekly))} / week ·{" "}
                  {formatMoney(roadRate(trailer.monthly))} / month
                </span>
              </dd>
            </div>
            <div className="rounded-2xl border border-line bg-white px-4 py-4">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
                Security deposit
              </dt>
              <dd className="mt-2 text-base leading-6 text-ink-soft">
                A security deposit is required. We&apos;ll tell you the amount when we confirm
                the trailer.
              </dd>
            </div>
            <div className="rounded-2xl border border-line bg-white px-4 py-4">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
                Pickup
              </dt>
              <dd className="mt-2 text-base leading-6 text-ink-soft">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-forest underline decoration-amber/60 underline-offset-4"
                >
                  {site.address}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span className="mt-1 block">
                  {site.hours}. {site.hoursNote}.
                </span>
              </dd>
            </div>
            <div className="rounded-2xl border border-line bg-white px-4 py-4">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
                Confirm it
              </dt>
              <dd className="mt-2 text-base leading-6 text-ink-soft">
                Call or message us with your dates, whether you want to stay on-site or take it on the
                road, and your tow vehicle if you&apos;re taking it.
              </dd>
            </div>
          </dl>
        </div>

        <aside
          id="booking"
          className="scroll-mt-28 rounded-3xl border border-line bg-white p-5 shadow-[0_12px_40px_rgb(27_67_50/0.08)] sm:p-6 lg:sticky lg:top-24"
        >
          <h2 className="font-display text-3xl text-forest">Rates</h2>
          <div className="mt-4">
            <DualRates
              nightly={trailer.nightly}
              weekly={trailer.weekly}
              monthly={trailer.monthly}
              layout="full"
            />
          </div>
          {savings > 0 ? (
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              On-site, a week is {formatMoney(trailer.weekly)}, which is {formatMoney(savings)}{" "}
              less than seven nights. On the road, use three times those on-site rates.
            </p>
          ) : null}
          <p className="mt-3 text-sm leading-6 text-muted">
            These are starting rates. A security deposit is required. Call or message us with
            your dates, the option you want, and your tow vehicle if you&apos;re taking it on the
            road.
          </p>

          <h2 id="booking-heading" className="mt-8 font-display text-3xl text-forest">
            Ask about dates
          </h2>
          <div className="mt-4">
            <InquiryForm
              trailerName={trailer.name}
              trailerSlug={trailer.slug}
              labelledBy="booking-heading"
            />
          </div>
        </aside>
      </div>

      <section className="mt-16 border-t border-line pt-12">
        <h2 className="font-display text-3xl text-forest">Other trailers on the lot</h2>
        <ul className="mt-6 grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <li key={item.slug} className="h-full">
              <TrailerCard trailer={item} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
