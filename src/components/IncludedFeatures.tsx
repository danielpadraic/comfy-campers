export function IncludedFeatures({ features }: { features: readonly string[] }) {
  return (
    <section aria-labelledby="included-heading">
      <h2 id="included-heading" className="mt-10 font-display text-3xl text-forest">
        Included
      </h2>
      <ul className="feature-list">
        {features.map((feature) => (
          <li key={feature} className="feature-item">
            <svg
              className="feature-check"
              viewBox="0 0 20 20"
              width="20"
              height="20"
              aria-hidden="true"
              focusable="false"
              style={{
                width: 20,
                height: 20,
                minWidth: 20,
                maxWidth: 20,
                flex: "0 0 20px",
              }}
            >
              <circle cx="10" cy="10" r="8" fill="#1B4332" fillOpacity="0.12" />
              <path
                d="M6 10.2 8.6 12.8 14 7.2"
                fill="none"
                stroke="#1B4332"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="feature-label">{feature}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
