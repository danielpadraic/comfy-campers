"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { sendInquiry } from "@/lib/send-inquiry";
import { stripeCheckoutEnabled, stripeComingSoonCopy } from "@/lib/payments";
import { RentalChoiceFields } from "@/components/RentalChoiceFields";
import { amberButtonClass, fieldClass, labelClass, outlineButtonClass } from "@/lib/ui";

type InquiryFormProps = {
  trailerName: string;
  trailerSlug: string;
  labelledBy: string;
};

export function InquiryForm({ trailerName, trailerSlug, labelledBy }: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!submitted) return;
    successRef.current?.focus();
  }, [submitted]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = {
      trailerSlug,
      trailerName,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      startDate: String(data.get("startDate") ?? ""),
      endDate: String(data.get("endDate") ?? ""),
      message: String(data.get("message") ?? ""),
      rentalOption: String(data.get("rentalOption") ?? ""),
    };

    if (payload.endDate < payload.startDate) {
      setError("The end date needs to be on or after the start date.");
      return;
    }

    setError(null);
    setPending(true);
    const result = await sendInquiry(payload);
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSubmitted(true);
  }

  return (
    <div>
      {submitted ? (
        <div className="rounded-2xl bg-forest-soft px-4 py-5">
          <h3
            ref={successRef}
            tabIndex={-1}
            className="font-display text-2xl text-forest outline-none"
          >
            We got your note.
          </h3>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            We sent a confirmation to your email. We&apos;ll look at the {trailerName} for those
            dates and write you back. If you need an answer sooner, call {site.phone}.
          </p>
          <button
            type="button"
            className={`${outlineButtonClass} mt-4`}
            onClick={() => setSubmitted(false)}
          >
            Send another note
          </button>
        </div>
      ) : (
        <form aria-labelledby={labelledBy} onSubmit={onSubmit} className="grid gap-4">
          <p className="text-sm text-muted">Fields marked * are required.</p>
          <RentalChoiceFields />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Name<span aria-hidden="true"> *</span>
              <input
                className={fieldClass}
                name="name"
                type="text"
                autoComplete="name"
                required
              />
            </label>
            <label className={labelClass}>
              Email<span aria-hidden="true"> *</span>
              <input
                className={fieldClass}
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>
          </div>
          <label className={labelClass}>
            Phone<span aria-hidden="true"> *</span>
            <input
              className={fieldClass}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Start date<span aria-hidden="true"> *</span>
              <input className={fieldClass} name="startDate" type="date" required />
            </label>
            <label className={labelClass}>
              End date<span aria-hidden="true"> *</span>
              <input className={fieldClass} name="endDate" type="date" required />
            </label>
          </div>
          <label className={labelClass}>
            Message <span className="font-medium text-muted">(optional)</span>
            <textarea
              className={`${fieldClass} h-auto min-h-32 py-3`}
              name="message"
              rows={4}
            />
          </label>
          {error ? (
            <p role="alert" className="text-sm font-semibold text-amber-deep">
              {error}
            </p>
          ) : null}
          <button type="submit" className={`${amberButtonClass} w-full`} disabled={pending}>
            {pending ? "Sending..." : "Send inquiry"}
          </button>
        </form>
      )}
      {stripeCheckoutEnabled ? null : (
        <p className="mt-4 rounded-2xl bg-amber-soft px-4 py-3 text-sm leading-6 text-ink">
          {stripeComingSoonCopy}
        </p>
      )}
    </div>
  );
}
