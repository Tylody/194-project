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
  annualUtilities,
}: {
  construction?: number;
  annualUtilities: number;
}) {
  const id = useId();
  const defaults = {
    construction: construction === undefined ? "" : String(Math.round(construction)),
    utilities: String(Math.round(annualUtilities)),
    years: "1",
  };
  const [inputs, setInputs] = useState(defaults);
  const fields = [
    { key: "construction", label: "Construction (USD, optional)", minimum: 0 },
    { key: "utilities", label: "Annual utilities (USD)", minimum: 0 },
    { key: "years", label: "Years of operation", minimum: 1 },
  ] as const;

  const hasConstruction = inputs.construction !== "";
  const constructionCost = hasConstruction ? wholeNumber(inputs.construction, 0) : 0;
  const yearlyCost = wholeNumber(inputs.utilities, 0);
  const years = wholeNumber(inputs.years, 1);
  const operatingCost = yearlyCost === null || years === null ? null : yearlyCost * years;
  const total = constructionCost === null || operatingCost === null ? null : constructionCost + operatingCost;

  return (
    <section aria-labelledby={`${id}-heading`} className="mt-6 border-t border-[var(--cds-border-subtle-01)] pt-4">
      <h3 id={`${id}-heading`} className="type-heading-02">Data center cost calculator</h3>
      <p className="type-body-01 mt-1 text-[var(--cds-text-secondary)]">
        The annual estimate covers electricity and water and stays constant over the selected period.
        Enter a construction cost to include it in the total.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {fields.map(({ key, label, minimum }) => (
          <TextInput
            key={key}
            id={`${id}-${key}`}
            labelText={label}
            inputMode="numeric"
            value={inputs[key]}
            invalid={key === "construction" ? constructionCost === null : wholeNumber(inputs[key], minimum) === null}
            invalidText={minimum === 0 ? "Enter a whole dollar amount of zero or more." : "Enter at least one whole year."}
            onChange={(event) => setInputs({ ...inputs, [key]: event.target.value.trim() })}
          />
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-4">
        {total !== null && operatingCost !== null && Number.isSafeInteger(total) ? (
          <dl className="type-body-01 flex flex-col gap-2">
            <div className="flex flex-wrap justify-between gap-x-4">
              <dt>Utility costs over the selected period</dt>
              <dd className="type-mono">{dollars.format(operatingCost)}</dd>
            </div>
            {hasConstruction && (
              <div className="type-heading-compact-01 flex flex-wrap justify-between gap-x-4">
                <dt>Estimated utility and construction costs</dt>
                <dd className="type-mono">{dollars.format(total)}</dd>
              </div>
            )}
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
