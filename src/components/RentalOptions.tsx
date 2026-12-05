import { site } from "@/data/site";

const options = [
  {
    title: "Stay On-Site",
    kicker: "Like a cabin",
    body: `The trailer stays parked at ${site.address}. You stay in it. No truck required.`,
    className: "border-forest/15 bg-forest-soft",
    titleClass: "text-forest",
  },
  {
    title: "Take On the Road",
    kicker: "You tow it",
    body: "Hook up at our place and take the trailer with you. On-the-road rates are three times the on-site price.",
    className: "border-amber/30 bg-amber-soft",
    titleClass: "text-amber-deep",
  },
] as const;

export function RentalOptions() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
      <h2 className="max-w-2xl text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
        Two ways to rent
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
        Same trailers. You either sleep in one on our lot, or you tow it and go.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {options.map((option) => (
          <article key={option.title} className={`rounded-3xl border p-6 ${option.className}`}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{option.kicker}</p>
            <h3 className={`mt-2 font-display text-3xl ${option.titleClass}`}>{option.title}</h3>
            <p className="mt-3 text-pretty text-lg leading-relaxed text-ink">{option.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
