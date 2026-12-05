/**
 * Card checkout is not connected yet.
 * When Stripe is added, set stripeCheckoutEnabled to true and start Checkout
 * from a FutureCheckoutRequest (trailer, dates, rate, email). Until then the
 * site only collects a booking inquiry.
 */
export const stripeCheckoutEnabled = false;

export type RentalRate = "nightly" | "weekly" | "monthly";

export type FutureCheckoutRequest = {
  trailerSlug: string;
  rate: RentalRate;
  startDate: string;
  endDate: string;
  customerEmail: string;
};

export const stripeComingSoonCopy =
  "Online payment through Stripe is coming. For now, send an inquiry and we'll confirm the trailer, the dates, and how to pay.";
