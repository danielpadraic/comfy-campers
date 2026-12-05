import Link from "next/link";
import { TrailerCard } from "@/components/TrailerCard";
import { getFeaturedTrailers } from "@/data/trailers";
import { forestButtonClass } from "@/lib/ui";

export function FeaturedTrailers() {
  const featured = getFeaturedTrailers();

  return (
    <section className="bg-cream-dark py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
              Trailers on the lot
            </h2>
            <p className="mt-3 text-pretty text-lg leading-relaxed text-ink-soft">
              A bunkhouse and two fifth-wheel toy haulers. Each one shows an on-site rate and an on-the-road rate.
            </p>
          </div>
          <Link href="/trailers" className={`${forestButtonClass} w-full shrink-0 sm:w-auto`}>
            See all trailers
          </Link>
        </div>
        <ul className="mt-8 grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((trailer) => (
            <li key={trailer.slug} className="h-full">
              <TrailerCard trailer={trailer} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
