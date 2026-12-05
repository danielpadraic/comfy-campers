"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { sendInquiry } from "@/lib/send-inquiry";
import { RentalChoiceFields } from "@/components/RentalChoiceFields";
import { amberButtonClass, fieldClass, labelClass, outlineButtonClass } from "@/lib/ui";

export function ContactForm({ labelledBy }: { labelledBy: string }) {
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
    setError(null);
    setPending(true);
    const result = await sendInquiry({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
      rentalOption: String(data.get("rentalOption") ?? ""),
    });
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-forest-soft px-4 py-5">
        <h3 ref={successRef} tabIndex={-1} className="font-display text-2xl text-forest outline-none">
          Message sent.
        </h3>
        <p className="mt-2 text-sm leading-6 text-ink-soft">
          We sent a confirmation to the email you left, and we&apos;ll write you back. If you
          need an answer sooner, call {site.phone}.
        </p>
        <button type="button" className={`${outlineButtonClass} mt-4`} onClick={() => setSubmitted(false)}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form aria-labelledby={labelledBy} onSubmit={onSubmit} className="grid gap-4">
      <p className="text-sm text-muted">Fields marked * are required.</p>
      <RentalChoiceFields />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Name<span aria-hidden="true"> *</span>
          <input className={fieldClass} name="name" type="text" autoComplete="name" required />
        </label>
        <label className={labelClass}>
          Email<span aria-hidden="true"> *</span>
          <input className={fieldClass} name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label className={labelClass}>
        Phone <span className="font-medium text-muted">(optional)</span>
        <input className={fieldClass} name="phone" type="tel" inputMode="tel" autoComplete="tel" />
      </label>
      <label className={labelClass}>
        Message<span aria-hidden="true"> *</span>
        <textarea
          className={`${fieldClass} h-auto min-h-32 py-3`}
          name="message"
          rows={5}
          required
        />
      </label>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-amber-deep">
          {error}
        </p>
      ) : null}
      <button type="submit" className={`${amberButtonClass} w-full sm:w-auto`} disabled={pending}>
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
