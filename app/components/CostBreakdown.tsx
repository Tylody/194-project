import { usd } from "../lib/format";
import type { CostGroup } from "../lib/types";

export default function CostBreakdown({ group, color }: { group: CostGroup; color: string }) {
  const total = group.items.reduce((s, i) => s + i.amount, 0);
  // Bars are shares of the positive items; negative adjustments get an empty bar.
  const scale = group.items.reduce((s, i) => s + Math.max(i.amount, 0), 0) || 1;
  return (
    // "!" beats Carbon's unlayered element resets.
    <section className="!mt-6 !border-0 !border-t !border-solid !border-[var(--cds-border-subtle-01)] !pt-4">
      <h3 className="flex justify-between gap-4 !text-sm !font-semibold !leading-[1.125rem] !tracking-[0.16px]">
        <span>
          {group.title}
          <span className="cds--visually-hidden">, total </span>
        </span>
        <span className="type-mono">{usd.format(total)}</span>
      </h3>
      <ul className="!mt-3 flex flex-col gap-3">
        {group.items.map((item) => (
          <li key={item.label} className="!text-sm !leading-5 !tracking-[0.16px]">
            <div className="flex justify-between gap-4">
              <span>{item.label}</span>
              <span className="type-mono text-[var(--cds-text-secondary)]">{usd.format(item.amount)}</span>
            </div>
            {/* Decorative: the exact amount is already in the text above. */}
            <div aria-hidden="true" className="!mt-1 h-2 bg-[var(--cds-layer-accent-01)]">
              <div className="h-full" style={{ width: `${(Math.max(item.amount, 0) / scale) * 100}%`, background: color }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
