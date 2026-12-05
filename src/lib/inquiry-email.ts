import { site } from "@/data/site";
import { rentalChoiceLabel, type RentalChoice } from "@/lib/rental-options";

const LOGO_URL = "https://comfycampers.vercel.app/email-logo.png";

export type InquiryEmail = {
  trailerLabel: string;
  rentalLabel: string;
  name: string;
  email: string;
  phone: string;
  startDate: string;
  endDate: string;
  message: string;
  choice: RentalChoice;
};

export function businessSubject(email: InquiryEmail) {
  return `New Inquiry – ${email.trailerLabel} – ${email.rentalLabel}`;
}

export function confirmationSubject() {
  return "We received your inquiry – Comfy Campers";
}

export function businessText(email: InquiryEmail) {
  return [
    "New inquiry from the Comfy Campers website",
    "",
    `Trailer: ${email.trailerLabel}`,
    `Rental type: ${email.rentalLabel}`,
    `Name: ${email.name}`,
    `Email: ${email.email}`,
    `Phone: ${email.phone}`,
    `Start date: ${email.startDate}`,
    `End date: ${email.endDate}`,
    "",
    "Message:",
    email.message,
  ].join("\n");
}

export function confirmationText(email: InquiryEmail) {
  const stayLine =
    email.choice === "on-site"
      ? `You asked to stay on-site, so the trailer would stay parked at ${site.address}.`
      : `You asked to take it on the road, so you'd tow it from ${site.address}.`;

  return [
    `Hi ${email.name},`,
    "",
    "Thanks for writing. We got your note, and someone from Comfy Campers will be in touch.",
    "",
    stayLine,
    "",
    "Here's what you sent:",
    `Trailer: ${email.trailerLabel}`,
    `Rental type: ${email.rentalLabel}`,
    `Start date: ${email.startDate}`,
    `End date: ${email.endDate}`,
    "",
    `If you need us sooner, call ${site.phone}.`,
    "",
    `Pickup is at ${site.address}.`,
    `Hours are ${site.hours}. ${site.hoursNote}.`,
    "",
    "Talk soon,",
    "Comfy Campers",
  ].join("\n");
}

export function businessHtml(email: InquiryEmail) {
  const rows = [
    ["Trailer", email.trailerLabel],
    ["Rental type", email.rentalLabel],
    ["Name", email.name],
    ["Email", email.email],
    ["Phone", email.phone],
    ["Start date", email.startDate],
    ["End date", email.endDate],
    ["Message", email.message],
  ];

  return shell({
    title: "New inquiry",
    intro: "Someone just wrote in from the website.",
    body: detailTable(rows),
  });
}

export function confirmationHtml(email: InquiryEmail) {
  const stayLine =
    email.choice === "on-site"
      ? `You asked to stay on-site, so the trailer would stay parked at ${escapeHtml(site.address)}.`
      : `You asked to take it on the road, so you'd tow it from ${escapeHtml(site.address)}.`;

  const rows = [
    ["Trailer", email.trailerLabel],
    ["Rental type", email.rentalLabel],
    ["Start date", email.startDate],
    ["End date", email.endDate],
  ];

  return shell({
    title: `Hi ${email.name},`,
    intro:
      "Thanks for writing. We got your note, and someone from Comfy Campers will be in touch.",
    body: `<p style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.5;color:#1C1917;">${stayLine}</p>
      <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;letter-spacing:0.08em;text-transform:uppercase;color:#E07A3D;">What you sent</p>
      ${detailTable(rows)}
      <p style="margin:20px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1C1917;">If you need us sooner, call <a href="${site.phoneHref}" style="color:#1B4332;font-weight:bold;">${escapeHtml(site.phone)}</a>.</p>`,
  });
}

export function formatInquiryDate(value: string) {
  if (!value) return "Not provided";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function rentalLabel(choice: RentalChoice) {
  return rentalChoiceLabel(choice);
}

function detailTable(rows: string[][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
    ${rows
      .map(
        ([label, value]) => `<tr>
          <td style="padding:10px 0;border-bottom:1px solid #E4DDD2;">
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;letter-spacing:0.08em;text-transform:uppercase;color:#E07A3D;">${escapeHtml(label)}</div>
            <div style="margin-top:4px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.45;color:#1C1917;white-space:pre-wrap;">${escapeHtml(value)}</div>
          </td>
        </tr>`,
      )
      .join("")}
  </table>`;
}

function shell({ title, intro, body }: { title: string; intro: string; body: string }) {
  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#F8F5F0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F5F0;">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:18px;overflow:hidden;">
            <tr>
              <td align="center" style="background:#1B4332;padding:28px 24px 24px;">
                <img src="${LOGO_URL}" width="96" height="96" alt="Comfy Campers" style="display:block;margin:0 auto 14px;border:0;width:96px;height:96px;border-radius:48px;" />
                <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.2;color:#F8F5F0;">${escapeHtml(title)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <p style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#44403C;">${escapeHtml(intro)}</p>
                ${body}
              </td>
            </tr>
            <tr>
              <td style="background:#1B4332;padding:18px 24px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#F8F5F0;">
                Comfy Campers<br />
                ${escapeHtml(site.address)}<br />
                ${escapeHtml(site.hours)}. ${escapeHtml(site.hoursNote)}.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
