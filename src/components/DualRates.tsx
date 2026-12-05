import { formatMoney } from "@/lib/format";
import { roadRate } from "@/lib/rental-options";

type DualRatesProps = {
  nightly: number;
  weekly: number;
  monthly: number;
  layout?: "card" | "full";
};

export function DualRates({ nightly, weekly, monthly, layout = "card" }: DualRatesProps) {
  const rows = [
    {
      key: "on-site",
      label: "Stay On-Site",
      note: "Parked on our lot",
      nightly,
      weekly,
      monthly,
      box: "border-forest/15 bg-forest-soft",
      labelClass: "text-forest",
    },
    {
      key: "on-the-road",
      label: "Take On the Road",
      note: "You tow it · 3× on-site",
      nightly: roadRate(nightly),
      weekly: roadRate(weekly),
      monthly: roadRate(monthly),
      box: "border-amber/30 bg-amber-soft",
      labelClass: "text-amber-deep",
    },
  ];

  if (layout === "card") {
    return (
      <div className="grid grid-cols-2 gap-2">
        {rows.map((row) => (
          <div key={row.key} className={`rounded-2xl border px-3 py-3 ${row.box}`}>
            <p className={`text-[11px] font-bold uppercase tracking-[0.12em] ${row.labelClass}`}>
              {row.label}
            </p>
            <p className="mt-1 font-display text-xl leading-none text-ink">
              {formatMoney(row.nightly)}
              <span className="font-sans text-xs font-semibold text-muted"> / night</span>
            </p>
            <p className="mt-1 text-xs leading-4 text-ink-soft">
              {formatMoney(row.weekly)} week
              <br />
              {formatMoney(row.monthly)} month
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {rows.map((row) => (
        <div key={row.key} className={`rounded-2xl border px-4 py-4 ${row.box}`}>
          <p className={`text-xs font-bold uppercase tracking-[0.14em] ${row.labelClass}`}>
            {row.label}
          </p>
          <p className="mt-1 text-sm text-ink-soft">{row.note}</p>
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-muted">Daily</dt>
              <dd className="font-display text-2xl text-ink">{formatMoney(row.nightly)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-muted">Weekly</dt>
              <dd className="font-semibold text-ink">{formatMoney(row.weekly)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-muted">Monthly</dt>
              <dd className="font-semibold text-ink">{formatMoney(row.monthly)}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );
}
