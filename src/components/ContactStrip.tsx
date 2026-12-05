import { site } from "@/data/site";
import { amberButtonClass } from "@/lib/ui";

export function ContactStrip() {
  return (
    <section className="px-3 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto grid max-w-6xl gap-8 overflow-hidden rounded-[1.75rem] bg-forest px-6 py-10 text-cream sm:rounded-[2rem] sm:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
        <div>
          <h2 className="text-balance font-display text-4xl leading-tight sm:text-5xl">
            Ask us what’s open.
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-cream/80">
            Call {site.phone} and tell us if you want to stay on the lot or take a trailer with you.
            Hours are {site.hours}. {site.hoursNote}.
          </p>
          <a href={site.phoneHref} className={`${amberButtonClass} mt-6 w-full sm:w-auto`}>
            Call {site.phone}
          </a>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-amber">Pickup</p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center font-display text-2xl leading-snug underline-offset-4 hover:underline"
          >
            {site.address}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p className="mt-4 text-cream/80">{site.hours}</p>
          <p className="text-cream/70">{site.hoursNote}</p>
        </div>
      </div>
    </section>
  );
}
