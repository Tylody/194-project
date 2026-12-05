"use client";

import type { Ref } from "react";
import { Tile } from "@carbon/react";
import { CATEGORIES } from "../lib/categories";
import { count, usd, wholeUsd } from "../lib/format";
import type { FundingPoint } from "../lib/types";
import CostBreakdown from "./CostBreakdown";
import Swatch from "./Swatch";

export default function DetailCard({
  point,
  counterpart,
  headingRef,
}: {
  point: FundingPoint;
  /** The location shown alongside this one. */
  counterpart?: FundingPoint;
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  const { label, color, shape } = CATEGORIES[point.category];
  // How many students' worth of the paired district's per-student funding a data center's
  // annual utility costs come to.
  const equivalentStudents =
    point.category === "datacenter" && counterpart?.students
      ? Math.round(point.funding / (counterpart.funding / counterpart.students))
      : undefined;
  return (
    <Tile role="article" aria-labelledby={`detail-${point.id}`} className="!p-6" style={{ boxShadow: `inset 0 4px 0 ${color}` }}>
      {/* Sizes and margins use "!" because Carbon's unlayered element styles beat the type-* classes. */}
      <p className="flex items-center gap-2 !text-xs !leading-4 !tracking-[0.32px] text-[var(--cds-text-secondary)]">
        <Swatch color={color} shape={shape} />
        {label}
      </p>
      {/* Name and location on the left, the headline amount right-aligned across from them.
          On a narrow card the amount wraps below and stays on the right. */}
      <div className="!mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id={`detail-${point.id}`} ref={headingRef} tabIndex={-1} className="!text-xl !font-normal !leading-7 focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--cds-focus)]">{point.name}</h2>
          {point.subtitle && <p className="!text-sm !leading-5 !tracking-[0.16px] text-[var(--cds-text-secondary)]">{point.subtitle}</p>}
        </div>
        <p className="!ml-auto !text-right !text-[2.625rem] !font-light !leading-[3.125rem] !tracking-normal">
          <span className="cds--visually-hidden">
            {point.category === "datacenter" ? "Estimated annual utility costs: " : "Funding: "}
          </span>
          {usd.format(point.funding)}
        </p>
      </div>
      <p className="!mt-2 !text-xs !leading-4 !tracking-[0.32px] text-[var(--cds-text-helper)]">
        {point.period} · Source: {point.source}
        {point.category === "datacenter" &&
          ". Electricity assumes full load year-round at a statewide industrial rate. Water uses modeled consumption and a county household-rate proxy."}
      </p>
      {point.breakdown?.map((g) => (
        <CostBreakdown key={g.title} group={g} color={color} />
      ))}
      {equivalentStudents !== undefined && counterpart && (
        <p className="!mt-6 !border-0 !border-t !border-solid !border-[var(--cds-border-subtle-01)] !pt-4 !text-xl !leading-7">
          Equivalent to{" "}
          <strong className="!font-semibold">
            {equivalentStudents < 1 ? "less than 1" : count.format(equivalentStudents)}
          </strong>{" "}
          {equivalentStudents <= 1 ? "student" : "students"} at {counterpart.name}
          {/school|district/i.test(counterpart.name) ? "" : " school district"}
        </p>
      )}
      {point.students !== undefined && (
        // "!" beats Carbon's unlayered margin and font resets.
        <dl className="!mt-6 flex flex-wrap gap-x-10 gap-y-3 !border-0 !border-t !border-solid !border-[var(--cds-border-subtle-01)] !pt-4">
          <div>
            <dt className="!text-xs !leading-4 !tracking-[0.32px] text-[var(--cds-text-helper)]">Students enrolled</dt>
            <dd className="!text-xl !leading-7">{count.format(point.students)}</dd>
          </div>
          <div>
            <dt className="!text-xs !leading-4 !tracking-[0.32px] text-[var(--cds-text-helper)]">Funding per student</dt>
            <dd className="!text-xl !leading-7">{wholeUsd.format(point.funding / point.students)}</dd>
          </div>
        </dl>
      )}
    </Tile>
  );
}
