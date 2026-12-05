export const ROAD_RATE_MULTIPLIER = 3;

export const rentalChoices = [
  {
    value: "on-site",
    label: "Stay On-Site",
    detail: "The trailer stays parked at 8255 Ustick Rd. You stay in it like a cabin.",
  },
  {
    value: "on-the-road",
    label: "Take On the Road",
    detail: "You tow the trailer and travel with it. This rate is three times the on-site price.",
  },
] as const;

export type RentalChoice = (typeof rentalChoices)[number]["value"];

export function isRentalChoice(value: string): value is RentalChoice {
  return value === "on-site" || value === "on-the-road";
}

export function rentalChoiceLabel(value: RentalChoice) {
  return value === "on-site" ? "Stay On-Site" : "Take On the Road";
}

export function roadRate(amount: number) {
  return amount * ROAD_RATE_MULTIPLIER;
}
