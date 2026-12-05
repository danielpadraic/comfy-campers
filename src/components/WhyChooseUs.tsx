const reasons = [
  {
    title: "We pick up the phone",
    body: "The shop is open 8 a.m. to 8 p.m. every day, and customer service is available after hours. You get us, not a call center in another state.",
  },
  {
    title: "You know what you’re towing",
    body: "Sleeps, length, and the nightly rate are on the page before you call. If you’re unsure the trailer matches your truck, ask. We’d rather say so up front.",
  },
  {
    title: "The price on the page is the price",
    body: "Daily, weekly, and monthly rates are listed for every trailer. A week costs less than seven separate nights, and you can see that before you inquire.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <h2 className="max-w-2xl text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
        Why rent from us
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
        A small lot, a local family, and trailers we would take out ourselves.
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
