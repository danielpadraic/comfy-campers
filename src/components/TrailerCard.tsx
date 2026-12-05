import Link from "next/link";
import { DualRates } from "@/components/DualRates";
import { TrailerArt } from "@/components/TrailerArt";
import { formatMoney } from "@/lib/format";
import { roadRate } from "@/lib/rental-options";
import type { Trailer } from "@/lib/trailers";

export function TrailerCard({ trailer }: { trailer: Trailer }) {
  return (
    <Link
      href={`/trailers/${trailer.slug}`}
      aria-label={`${trailer.name}, ${trailer.typeLabel}, sleeps ${trailer.sleepsLabel}, ${trailer.lengthLabel}. Stay on-site from ${formatMoney(trailer.nightly)} a night. Take on the road from ${formatMoney(roadRate(trailer.nightly))} a night.`}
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
        <div className="mt-auto space-y-3 pt-2">
          <DualRates nightly={trailer.nightly} weekly={trailer.weekly} monthly={trailer.monthly} />
          <span className="inline-flex h-11 w-full items-center justify-center rounded-full bg-forest px-4 text-sm font-bold text-cream transition group-hover:bg-amber group-hover:text-forest-deep">
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
