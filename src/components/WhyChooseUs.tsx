const reasons = [
  {
    title: "We pick up the phone",
    body: "The shop is open 8 a.m. to 8 p.m. every day, and customer service is available after hours. You get us, not a call center in another state.",
  },
  {
    title: "Stay put, or hook up",
    body: "Every trailer can be used on our lot or towed. If you take it on the road and you’re unsure about your truck, ask. We’d rather say so up front.",
  },
  {
    title: "Both prices are on the page",
    body: "On-site and on-the-road rates are listed for every trailer. The road price is three times the on-site price, for a night, a week, or a month.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <h2 className="max-w-2xl text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
        Why rent from us
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
        A small lot in Nampa. Sleep in a trailer here, or take one with you.
      </p>
      <ol className="mt-8 grid list-none gap-4 md:grid-cols-3">
        {reasons.map((reason, index) => (
          <li key={reason.title} className="rounded-3xl border border-line bg-white p-6">
            <span className="font-display text-3xl text-amber">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-display text-2xl leading-tight text-forest">{reason.title}</h3>
            <p className="mt-3 text-pretty leading-relaxed text-ink-soft">{reason.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
