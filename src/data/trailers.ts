import type { Trailer } from "@/lib/trailers";

export const trailers: Trailer[] = [
  {
    slug: "2020-open-range-328bhs",
    name: "2020 Open Range 328BHS Bunkhouse",
    summary: "Bunkhouse travel trailer with a bath and a half, three slides, and an outdoor kitchen.",
    description:
      "This is a 2020 Open Range 328BHS, a bunkhouse travel trailer about 33 to 35 feet long. It sleeps six to eight. You get a bath and a half, a full kitchen with a full-size refrigerator, an electric fireplace, and four TVs. Outside there's a kitchen and a Traeger smoker. Three slides open the living space up. It's a long trailer, so call about your tow vehicle before you reserve it.",
    type: "travel-trailer",
    typeLabel: "Travel trailer",
    sleepsLabel: "6–8",
    sleepsMin: 6,
    sleepsMax: 8,
    lengthLabel: "33–35 ft",
    lengthMin: 33,
    lengthMax: 35,
    year: 2020,
    nightly: 139,
    weekly: 900,
    monthly: 2700,
    features: [
      "1.5 baths",
      "Full kitchen",
      "Full-size refrigerator",
      "Electric fireplace",
      "4 TVs",
      "Outdoor kitchen",
      "Traeger smoker",
      "3 slide-outs",
    ],
    art: "pine",
  },
  {
    slug: "2021-xlr-nitro-35dk5",
    name: "2021 Forest River XLR Nitro 35DK5",
    summary: "Fifth-wheel toy hauler with a 15-foot garage, three slides, and two bathrooms.",
    description:
      "The 2021 Forest River XLR Nitro 35DK5 is a fifth-wheel toy hauler, about 35 feet, sleeping six to eight. People pick it for the 15-foot garage, along with three slides and two bathrooms. Use the garage for bikes or toys, or just for the extra enclosed space.",
    type: "fifth-wheel",
    typeLabel: "Fifth-wheel toy hauler",
    sleepsLabel: "6–8",
    sleepsMin: 6,
    sleepsMax: 8,
    lengthLabel: "35 ft",
    lengthMin: 35,
    lengthMax: 35,
    year: 2021,
    nightly: 149,
    weekly: 970,
    monthly: 2900,
    features: ["15-foot garage", "3 slide-outs", "2 bathrooms"],
    art: "lake",
  },
  {
    slug: "2022-keystone-fuzion-428",
    name: "2022 Keystone Fuzion 428",
    summary: "Luxury fifth-wheel toy hauler with a 13-foot garage, a king bed, and room for nine.",
    description:
      "The 2022 Keystone Fuzion 428 is the longest trailer on the lot, at 44 feet 11 inches, and it sleeps up to nine. It's a luxury fifth-wheel toy hauler with a 13-foot garage, three slides, and an open living area. The front bedroom has a king bed. The kitchen has an 18.3 cu. ft. refrigerator, there's washer and dryer prep, and an outdoor kitchen. Plan on a truck that can handle a trailer this size.",
    type: "fifth-wheel",
    typeLabel: "Fifth-wheel toy hauler",
    sleepsLabel: "Up to 9",
    sleepsMin: 6,
    sleepsMax: 9,
    lengthLabel: "44' 11\"",
    lengthMin: 45,
    lengthMax: 45,
    year: 2022,
    nightly: 179,
    weekly: 1150,
    monthly: 3400,
    features: [
      "13-foot garage",
      "3 slide-outs",
      "Open living area",
      "King bed in front bedroom",
      "Washer/dryer prep",
      "18.3 cu. ft. refrigerator",
      "Outdoor kitchen",
    ],
    art: "dusk",
  },
];

const bySlug = new Map(trailers.map((trailer) => [trailer.slug, trailer]));

export function getTrailer(slug: string) {
  return bySlug.get(slug);
}

export function getFeaturedTrailers() {
  return trailers;
}

export function fleetSummary() {
  const first = trailers[0];
  if (!first) {
    return { nightly: 0, sleepsMin: 0, sleepsMax: 0, count: 0 };
  }

  let nightly = first.nightly;
  let sleepsMin = first.sleepsMin;
  let sleepsMax = first.sleepsMax;

  for (const trailer of trailers) {
    if (trailer.nightly < nightly) nightly = trailer.nightly;
    if (trailer.sleepsMin < sleepsMin) sleepsMin = trailer.sleepsMin;
    if (trailer.sleepsMax > sleepsMax) sleepsMax = trailer.sleepsMax;
  }

  return { nightly, sleepsMin, sleepsMax, count: trailers.length };
}
