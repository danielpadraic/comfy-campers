"use server";

import { Resend } from "resend";
import { site } from "@/data/site";
import {
  businessHtml,
  businessSubject,
  businessText,
  confirmationHtml,
  confirmationSubject,
  confirmationText,
  formatInquiryDate,
} from "@/lib/inquiry-email";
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

  const inquiry = {
    trailerLabel: isTrailerInquiry ? `${trailerName} (${trailerSlug})` : "General Contact",
    rentalLabel: rentalChoiceLabel(choice),
    name,
    email,
    phone: phone || "Not provided",
    startDate: formatInquiryDate(startDate),
    endDate: formatInquiryDate(endDate),
    message: message || "Not provided",
    choice,
  };
  const from = process.env.RESEND_FROM_EMAIL ?? "Comfy Campers <inquiries@comfycampersidaho.com>";

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const [notice, confirmation] = await Promise.all([
      resend.emails.send({
        from,
        to: TO,
        cc: CC,
        replyTo: email,
        subject: businessSubject(inquiry),
        html: businessHtml(inquiry),
        text: businessText(inquiry),
      }),
      resend.emails.send({
        from,
        to: email,
        replyTo: site.email,
        subject: confirmationSubject(),
        html: confirmationHtml(inquiry),
        text: confirmationText(inquiry),
      }),
    ]);

    if (notice.error || confirmation.error) {
      console.error("Inquiry email failed", notice.error ?? confirmation.error);
      return {
        ok: false,
        error: `We couldn't send that. Call ${site.phone} or email ${site.email}.`,
      };
    }
  } catch (error) {
    console.error("Inquiry email failed", error);
    return {
      ok: false,
      error: `We couldn't send that. Call ${site.phone} or email ${site.email}.`,
    };
  }

  return { ok: true };
}
