import { PinIcon } from "@/components/icons";
import { site } from "@/data/site";
import { forestButtonClass } from "@/lib/ui";

export function MapCard() {
  return (
    <div className="relative min-h-72 overflow-hidden rounded-3xl border border-line bg-[#e7efe8]">
      <svg
        viewBox="0 0 400 280"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path d="M0 92h400" stroke="#F8F5F0" strokeWidth="22" />
        <path d="M148 0v280" stroke="#F8F5F0" strokeWidth="18" />
        <path d="M0 176h400" stroke="#E07A3D" strokeWidth="8" strokeOpacity="0.8" />
        <path d="M250 0v280" stroke="#D5E2D4" strokeWidth="10" />
        <path d="M0 40h400" stroke="#D5E2D4" strokeWidth="8" />
      </svg>
      <div className="relative flex min-h-72 flex-col items-center justify-center gap-3 px-6 py-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-cream shadow-lg">
          <PinIcon />
        </span>
        <p className="font-display text-3xl text-forest">Pickup</p>
        <p className="max-w-xs text-sm font-semibold leading-6 text-ink-soft">{site.address}</p>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${forestButtonClass} mt-2`}
        >
          Open in Google Maps
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
