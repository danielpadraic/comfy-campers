import Link from "next/link";
import { TrailerArt } from "@/components/TrailerArt";
import { formatMoney } from "@/lib/format";
import type { Trailer } from "@/lib/trailers";

export function TrailerCard({ trailer }: { trailer: Trailer }) {
  return (
    <Link
      href={`/trailers/${trailer.slug}`}
      aria-label={`${trailer.name}, ${trailer.typeLabel}, sleeps ${trailer.sleepsLabel}, ${trailer.lengthLabel}, from ${formatMoney(trailer.nightly)} per night`}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_10px_30px_rgb(27_67_50/0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
    >
      <TrailerArt art={trailer.art} className="h-48 sm:h-52" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
            {trailer.typeLabel}
          </p>
          <h3 className="mt-1 font-display text-2xl leading-tight text-forest">{trailer.name}</h3>
          <p className="mt-2 text-sm font-semibold text-muted">
            Sleeps {trailer.sleepsLabel}
            <span aria-hidden="true"> · </span>
            {trailer.lengthLabel}
          </p>
        </div>
        <p className="text-[15px] leading-6 text-ink-soft">{trailer.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <p>
            <span className="block text-xs font-bold uppercase tracking-wide text-muted">
              Starting at
            </span>
            <span className="font-display text-2xl text-ink">{formatMoney(trailer.nightly)}</span>
            <span className="text-sm text-muted"> / night</span>
          </p>
          <span className="inline-flex h-11 shrink-0 items-center rounded-full bg-forest px-4 text-sm font-bold text-cream transition group-hover:bg-amber group-hover:text-forest-deep">
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
