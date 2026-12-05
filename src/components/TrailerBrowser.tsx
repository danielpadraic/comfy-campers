"use client";

import { useState } from "react";
import { TrailerCard } from "@/components/TrailerCard";
import { site } from "@/data/site";
import {
  filterTrailers,
  priceFilters,
  sleepsFilters,
  typeFilters,
  type PriceFilter,
  type SleepsFilter,
  type Trailer,
  type TypeFilter,
} from "@/lib/trailers";
import { outlineButtonClass } from "@/lib/ui";

export function TrailerBrowser({ trailers }: { trailers: Trailer[] }) {
  const [sleeps, setSleeps] = useState<SleepsFilter>("all");
  const [type, setType] = useState<TypeFilter>("all");
  const [price, setPrice] = useState<PriceFilter>("all");

  const filtered = filterTrailers(trailers, { sleeps, type, price });
  const isFiltered = sleeps !== "all" || type !== "all" || price !== "all";

  function reset() {
    setSleeps("all");
    setType("all");
    setPrice("all");
  }

  return (
    <div>
      <fieldset className="rounded-3xl border border-line bg-white p-4 shadow-[0_10px_30px_rgb(27_67_50/0.05)] sm:p-5">
        <legend className="px-1 text-sm font-bold text-forest">Filters</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect
            id="filter-sleeps"
            label="Sleeps"
            value={sleeps}
            onChange={(value) => setSleeps(value as SleepsFilter)}
            options={sleepsFilters}
          />
          <FilterSelect
            id="filter-type"
            label="Type"
            value={type}
            onChange={(value) => setType(value as TypeFilter)}
            options={typeFilters}
          />
          <FilterSelect
            id="filter-price"
            label="Max on-site price"
            value={price}
            onChange={(value) => setPrice(value as PriceFilter)}
            options={priceFilters}
          />
          <div className="flex items-end">
            {isFiltered ? (
              <button type="button" className={`${outlineButtonClass} w-full`} onClick={reset}>
                Clear filters
              </button>
            ) : (
              <p className="pb-3 text-sm text-muted">Max price is the on-site nightly rate.</p>
            )}
          </div>
        </div>
      </fieldset>

      <p aria-live="polite" className="mt-6 text-sm font-semibold text-muted">
        {filtered.length === trailers.length
          ? `${trailers.length} trailers`
          : `${filtered.length} of ${trailers.length} trailers`}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-forest/25 bg-white px-6 py-12 text-center">
          <h2 className="font-display text-3xl text-forest">Nothing in that range</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">
            Try a different type or a higher nightly rate. If you tell us the dates and how
            many people are going, we can usually point you to a close fit.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button type="button" className={outlineButtonClass} onClick={reset}>
              Clear filters
            </button>
            <a href={site.phoneHref} className="inline-flex h-12 items-center font-bold text-forest">
              Or call {site.phone}
            </a>
          </div>
        </div>
      ) : (
        <ul className="mt-4 grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((trailer) => (
            <li key={trailer.slug} className="h-full">
              <TrailerCard trailer={trailer} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
}) {
  return (
    <label htmlFor={id} className="block text-sm font-bold text-ink">
      {label}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 h-12 w-full rounded-xl border border-line bg-cream px-3 text-base font-semibold text-ink"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
