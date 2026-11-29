import { useId, useState } from "react";
import { Button, TextInput } from "@carbon/react";

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function wholeNumber(value: string, minimum: number) {
  const number = Number(value);
  return /^\d+$/.test(value) && Number.isSafeInteger(number) && number >= minimum ? number : null;
}

export default function CostCalculator({
  construction,
  annualUpkeep,
}: {
  construction: number;
  annualUpkeep: number;
}) {
  const id = useId();
  const defaults = {
    construction: String(Math.round(construction)),
    upkeep: String(Math.round(annualUpkeep)),
    years: "1",
  };
  const [inputs, setInputs] = useState(defaults);
  const fields = [
    { key: "construction", label: "Construction (USD)", minimum: 0 },
    { key: "upkeep", label: "Annual upkeep (USD)", minimum: 0 },
    { key: "years", label: "Years of operation", minimum: 1 },
  ] as const;

  const constructionCost = wholeNumber(inputs.construction, 0);
  const yearlyCost = wholeNumber(inputs.upkeep, 0);
  const years = wholeNumber(inputs.years, 1);
  const operatingCost = yearlyCost === null || years === null ? null : yearlyCost * years;
  const total = constructionCost === null || operatingCost === null ? null : constructionCost + operatingCost;

  return (
    <section aria-labelledby={`${id}-heading`} className="mt-6 border-t border-[var(--cds-border-subtle-01)] pt-4">
      <h3 id={`${id}-heading`} className="type-heading-02">Data center cost calculator</h3>
      <p className="type-body-01 mt-1 text-[var(--cds-text-secondary)]">
        Adjust the mock costs to estimate construction plus upkeep over your chosen operating period.
        Annual upkeep stays constant over the period.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {fields.map(({ key, label, minimum }) => (
          <TextInput
            key={key}
            id={`${id}-${key}`}
            labelText={label}
            inputMode="numeric"
            value={inputs[key]}
            invalid={wholeNumber(inputs[key], minimum) === null}
            invalidText={minimum === 0 ? "Enter a whole dollar amount of zero or more." : "Enter at least one whole year."}
            onChange={(event) => setInputs({ ...inputs, [key]: event.target.value.trim() })}
          />
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-4">
        {total !== null && operatingCost !== null && Number.isSafeInteger(total) ? (
          <dl className="type-body-01 flex flex-col gap-2">
            <div className="flex flex-wrap justify-between gap-x-4">
              <dt>Upkeep over the selected period</dt>
              <dd className="type-mono">{dollars.format(operatingCost)}</dd>
            </div>
            <div className="type-heading-compact-01 flex flex-wrap justify-between gap-x-4">
              <dt>Estimated total cost</dt>
              <dd className="type-mono">{dollars.format(total)}</dd>
            </div>
          </dl>
        ) : (
          <p className="type-body-01">
            {total === null ? "Enter valid values to calculate the estimate." : "The estimate is too large to calculate. Reduce the costs or years."}
          </p>
        )}
      </div>
      <Button kind="ghost" size="sm" className="mt-2" onClick={() => setInputs(defaults)}>
        Reset assumptions
      </Button>
    </section>
  );
}
