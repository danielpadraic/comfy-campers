export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="bg-forest text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {eyebrow ? (
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-balance font-display text-4xl leading-[1.08] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-cream/80">{lede}</p>
      </div>
    </section>
  );
}
