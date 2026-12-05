export type TrailerArtTone = "meadow" | "pine" | "lake" | "desert" | "dusk";

export type TrailerKind = "travel-trailer" | "fifth-wheel";

export type Trailer = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  type: TrailerKind;
  typeLabel: string;
  sleepsLabel: string;
  sleepsMin: number;
  sleepsMax: number;
  lengthLabel: string;
  lengthMin: number;
  lengthMax: number;
  year: number;
  nightly: number;
  weekly: number;
  monthly: number;
  features: string[];
  art: TrailerArtTone;
};

export const sleepsFilters = [
  { value: "all", label: "Any" },
  { value: "6-8", label: "6–8" },
  { value: "9", label: "Up to 9" },
] as const;

export const typeFilters = [
  { value: "all", label: "Any type" },
  { value: "travel-trailer", label: "Travel trailer" },
  { value: "fifth-wheel", label: "Fifth-wheel toy hauler" },
] as const;

export const priceFilters = [
  { value: "all", label: "Any price" },
  { value: "140", label: "Up to $140" },
  { value: "150", label: "Up to $150" },
  { value: "180", label: "Up to $180" },
] as const;

export type SleepsFilter = (typeof sleepsFilters)[number]["value"];
export type TypeFilter = (typeof typeFilters)[number]["value"];
export type PriceFilter = (typeof priceFilters)[number]["value"];

export type TrailerFilters = {
  sleeps: SleepsFilter;
  type: TypeFilter;
  price: PriceFilter;
};

export function weeklySavings(trailer: Trailer) {
  return trailer.nightly * 7 - trailer.weekly;
}

export function filterTrailers(list: readonly Trailer[], filters: TrailerFilters) {
  return list.filter((trailer) => {
    if (!matchesSleeps(trailer, filters.sleeps)) return false;
    if (!matchesType(trailer, filters.type)) return false;
    if (!matchesPrice(trailer, filters.price)) return false;
    return true;
  });
}

function matchesSleeps(trailer: Trailer, filter: SleepsFilter) {
  if (filter === "all") return true;
  if (filter === "6-8") return trailer.sleepsMax <= 8;
  return trailer.sleepsMax >= 9;
}

function matchesType(trailer: Trailer, filter: TypeFilter) {
  if (filter === "all") return true;
  return trailer.type === filter;
}

function matchesPrice(trailer: Trailer, filter: PriceFilter) {
  if (filter === "all") return true;
  return trailer.nightly <= Number(filter);
}
