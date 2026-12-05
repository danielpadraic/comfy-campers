import Image from "next/image";
import Link from "next/link";
import { Slogan } from "@/components/Slogan";
import { fleetSummary, getTrailer } from "@/data/trailers";
import { site } from "@/data/site";
import { formatMoney } from "@/lib/format";
import { roadRate } from "@/lib/rental-options";
import { amberButtonClass, creamOutlineButtonClass } from "@/lib/ui";

export function Hero() {
  const fleet = fleetSummary();
  const spotlight = getTrailer("2020-open-range-328bhs");

  return (
    <section className="px-3 pt-3 sm:px-6 sm:pt-6">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-forest text-cream sm:rounded-[2rem]">
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-amber/20 blur-3xl" />
        <div className="grid items-center gap-8 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12 lg:py-16">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-amber-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
              Pickup in Nampa
            </p>
            <h1 className="mt-5 max-w-xl text-balance font-display text-[2.35rem] leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Stay on the lot, or take a trailer on the road.
            </h1>
            <Slogan className="mt-4 text-sm font-bold uppercase tracking-[0.22em] text-cream sm:text-base" />
          </div>
          <div className="flex flex-col items-center justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Image
              src="/logo.png"
              alt="Comfy Campers logo. Stay a little, stay a while."
              width={520}
              height={520}
              priority
              className="h-auto w-60 drop-shadow-[0_22px_40px_rgb(0_0_0/0.35)] sm:w-72 lg:w-full lg:max-w-[22.5rem]"
            />
            {spotlight ? (
              <Link
                href={`/trailers/${spotlight.slug}`}
                className="mt-6 w-full max-w-sm rounded-2xl bg-cream px-4 py-3 text-ink shadow-lg transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
                  On the lot or on the road
                </p>
                <p className="mt-1 font-display text-2xl leading-tight text-forest">{spotlight.name}</p>
                <p className="mt-1 text-sm font-semibold text-ink-soft">
                  On-site {formatMoney(spotlight.nightly)} / night · On the road{" "}
                  {formatMoney(roadRate(spotlight.nightly))} / night
                </p>
              </Link>
            ) : null}
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-cream/85">
              Stay in a trailer parked at {site.address}, or tow one and travel with it. On-the-road
              rates are three times the on-site price.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/trailers" className={`${amberButtonClass} w-full sm:w-auto`}>
                Browse Trailers
              </Link>
              <a href={site.phoneHref} className={`${creamOutlineButtonClass} w-full sm:w-auto`}>
                Call {site.phone}
              </a>
            </div>
            <p className="mt-8 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/15 pt-6 text-sm font-semibold leading-6 text-cream/80">
              <span>On-site from {formatMoney(fleet.nightly)} / night</span>
              <span className="text-amber" aria-hidden="true">
                ·
              </span>
              <span>On the road from {formatMoney(roadRate(fleet.nightly))} / night</span>
              <span className="text-amber" aria-hidden="true">
                ·
              </span>
              <span>
                Sleeps {fleet.sleepsMin}–{fleet.sleepsMax}
              </span>
              <span className="text-amber" aria-hidden="true">
                ·
              </span>
              <span className="whitespace-nowrap">{site.hours}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
