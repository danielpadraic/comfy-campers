"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { amberButtonClass, fieldClass, labelClass, outlineButtonClass } from "@/lib/ui";

export function ContactForm({ labelledBy }: { labelledBy: string }) {
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!submitted) return;
    successRef.current?.focus();
  }, [submitted]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log("Contact message", {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-forest-soft px-4 py-5">
        <h3 ref={successRef} tabIndex={-1} className="font-display text-2xl text-forest outline-none">
          Message sent.
        </h3>
        <p className="mt-2 text-sm leading-6 text-ink-soft">
          We&apos;ll reply to the email you left. If it&apos;s about a trailer for this weekend,
          calling is faster: {site.phone}.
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
      <button type="submit" className={`${amberButtonClass} w-full sm:w-auto`}>
        Send message
      </button>
    </form>
  );
}
