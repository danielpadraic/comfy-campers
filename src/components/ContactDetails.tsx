import { site } from "@/data/site";

const items = [
  {
    label: "Phone",
    value: site.phone,
    href: site.phoneHref,
    external: false,
  },
  {
    label: "Email",
    value: site.email,
    href: site.emailHref,
    external: false,
  },
  {
    label: "Pickup",
    value: site.address,
    href: site.mapsUrl,
    external: true,
  },
  {
    label: "Hours",
    value: site.hours,
    note: site.hoursNote,
    href: undefined,
    external: false,
  },
] as const;

export function ContactDetails() {
  return (
    <dl className="grid gap-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-line bg-white px-4 py-4">
          <dt className="text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
            {item.label}
          </dt>
          <dd className="mt-2 text-base font-semibold leading-6 text-ink">
            {item.href ? (
              <a
                href={item.href}
                className="underline decoration-amber/60 underline-offset-4 hover:decoration-amber"
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {item.value}
                {item.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
            ) : (
              item.value
            )}
            {"note" in item && item.note ? (
              <span className="mt-1 block text-sm font-medium text-muted">{item.note}</span>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
