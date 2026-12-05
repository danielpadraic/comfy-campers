const steps = [
  {
    title: "Pick a trailer",
    body: "Look through the three on the lot and choose the one that fits your group.",
  },
  {
    title: "Call or send your dates",
    body: "Tell us when you want it and what you’re towing with. We’ll check if it’s free.",
  },
  {
    title: "Pickup on Ustick Road",
    body: "If the dates work, you pick the trailer up at our place in Nampa.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <h2 className="text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
        How it works
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
        No online checkout yet. Three steps, then you’re on the road.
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
