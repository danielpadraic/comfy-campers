import { rentalChoices } from "@/lib/rental-options";
import { labelClass } from "@/lib/ui";

export function RentalChoiceFields() {
  return (
    <fieldset>
      <legend className={labelClass}>
        How do you want to use it?<span aria-hidden="true"> *</span>
      </legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {rentalChoices.map((choice, index) => (
          <label
            key={choice.value}
            className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border px-3 py-3 ${
              choice.value === "on-site"
                ? "border-forest/15 bg-forest-soft"
                : "border-amber/30 bg-amber-soft"
            }`}
          >
            <input
              className="mt-1"
              type="radio"
              name="rentalOption"
              value={choice.value}
              required={index === 0}
            />
            <span>
              <span className="block text-sm font-bold text-ink">{choice.label}</span>
              <span className="mt-0.5 block text-sm font-medium leading-5 text-ink-soft">
                {choice.detail}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
