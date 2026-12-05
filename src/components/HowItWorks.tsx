const steps = [
  {
    title: "Pick a trailer",
    body: "Choose which one, and whether you want to stay on the lot or take it on the road.",
  },
  {
    title: "Call or send your dates",
    body: "Tell us the dates. If you’re towing, tell us about the truck too. We’ll check if it’s free.",
  },
  {
    title: "Stay, or pick up and go",
    body: "On-site stays happen at 8255 Ustick Rd. Road rentals hook up there and leave with you.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <h2 className="text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
        How it works
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
        No online checkout yet. Tell us which way you want the trailer, and we’ll confirm the dates.
      </p>
      <ol className="mt-8 grid list-none gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-3xl border border-line bg-white p-6">
            <span className="font-display text-3xl text-amber">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-display text-2xl leading-tight text-forest">{step.title}</h3>
            <p className="mt-3 text-pretty leading-relaxed text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
