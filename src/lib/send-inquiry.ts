"use server";

import { Resend } from "resend";
import { site } from "@/data/site";
import { isRentalChoice, rentalChoiceLabel, type RentalChoice } from "@/lib/rental-options";

const TO = "comfycampersidaho@gmail.com";
const CC = "danielpadraic@gmail.com";

export type InquiryInput = {
  name: string;
  email: string;
  phone: string;
  message: string;
  startDate?: string;
  endDate?: string;
  trailerName?: string;
  trailerSlug?: string;
  rentalOption?: string;
};

export type InquiryResult = { ok: true } | { ok: false; error: string };

export async function sendInquiry(input: InquiryInput): Promise<InquiryResult> {
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();
  const startDate = input.startDate?.trim() ?? "";
  const endDate = input.endDate?.trim() ?? "";
  const trailerName = input.trailerName?.trim() ?? "";
  const trailerSlug = input.trailerSlug?.trim() ?? "";
  const rentalOption = input.rentalOption?.trim() ?? "";
  const isTrailerInquiry = trailerName.length > 0;
  const choice: RentalChoice | null = isRentalChoice(rentalOption) ? rentalOption : null;

  if (!name || !email) {
    return { ok: false, error: "Name and email are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "That email address doesn't look right." };
  }
  if (isTrailerInquiry && !phone) {
    return { ok: false, error: "A phone number is required for a trailer inquiry." };
  }
  if (isTrailerInquiry && (!startDate || !endDate)) {
    return { ok: false, error: "Start and end dates are required." };
  }
  if (startDate && endDate && endDate < startDate) {
    return { ok: false, error: "The end date needs to be on or after the start date." };
  }
  if (!isTrailerInquiry && !message) {
    return { ok: false, error: "Add a message so we know what you need." };
  }
  if (!choice) {
    return { ok: false, error: "Choose Stay On-Site or Take On the Road." };
  }
  if ([name, email, phone, message, trailerName].some((value) => value.length > 5000)) {
    return { ok: false, error: "That message is too long. Call us instead." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: `Email isn't set up yet. Call ${site.phone} or write ${site.email}.`,
    };
  }

  const from = process.env.RESEND_FROM_EMAIL ?? "Comfy Campers <onboarding@resend.dev>";
  const trailerLine = isTrailerInquiry ? `${trailerName} (${trailerSlug})` : "General question";
  const lines = [
    `Trailer: ${trailerLine}`,
    `Rental option: ${rentalChoiceLabel(choice)}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Start date: ${startDate || "Not provided"}`,
    `End date: ${endDate || "Not provided"}`,
    "",
    "Message:",
    message || "Not provided",
  ];
  const text = lines.join("\n");
  const subject = isTrailerInquiry
    ? `Trailer inquiry: ${trailerName}`
    : `Contact message from ${name}`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: TO,
    cc: CC,
    replyTo: email,
    subject,
    text,
  });

  if (error) {
    console.error("Inquiry email failed", error);
    return {
      ok: false,
      error: `We couldn't send that. Call ${site.phone} or email ${site.email}.`,
    };
  }

  return { ok: true };
}
