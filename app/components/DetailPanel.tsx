"use client";

import { useEffect, useRef } from "react";
import { Button, IconButton, Tag } from "@carbon/react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "@carbon/icons-react";
import type { FundingPoint } from "../lib/types";
import PointList from "./PointList";
import DetailCard from "./DetailCard";

interface Props {
  point: FundingPoint | null;
  paired: { point: FundingPoint; km: number } | null;
  nearbyIndex: number;
  nearbyCount: number;
  onStep: (delta: number) => void;
  points: FundingPoint[];
  onSelect: (id: string) => void;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  onClear: () => void;
}

export default function DetailPanel({ point, paired, nearbyIndex, nearbyCount, onStep, points, onSelect, hoveredId, onHover, onClear }: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Selecting a point swaps the list for the detail view, which would otherwise drop
  // keyboard focus onto <body>. Move it to the new content instead (WCAG 2.4.3).
  useEffect(() => {
    if (point) headingRef.current?.focus();
  }, [point]);

  const handleClear = () => {
    const id = point?.id;
    onClear();
    // Return focus to the item the user came from, falling back to the search field.
    requestAnimationFrame(() => {
      const list = listRef.current;
      const target =
        (id && list?.querySelector<HTMLElement>(`[data-point-id="${CSS.escape(id)}"] button`)) ||
        list?.querySelector<HTMLElement>("input");
      target?.focus();
    });
  };

  // Always show the data center second (below) so the contrast reads consistently.
  const [left, right] =
    point && paired && point.category === "datacenter" ? [paired.point, point] : [point, paired?.point];

  return (
    <aside aria-label={point ? "Selected location details" : "Locations"} className="w-full md:flex-1">
      {/* Kept mounted (just hidden) so the search query and paging survive viewing a point. */}
      <div ref={listRef} hidden={!!point}>
        <PointList points={points} onSelect={onSelect} hoveredId={hoveredId} onHover={onHover} />
      </div>
      {point && left && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <Button kind="ghost" size="sm" renderIcon={ArrowLeft} onClick={handleClear}>
              Back to all locations
            </Button>
            {paired && (
              <div className="ml-auto flex items-center gap-2">
                {/* Announced politely so screen readers hear the result of the arrows. */}
                <div aria-live="polite">
                  <Tag type="gray" size="md">
                    {nearbyCount > 1
                      ? `School District ${nearbyIndex + 1} of ${nearbyCount}`
                      : `Nearest ${point.category === "datacenter" ? "school district" : "data center"}`}
                    : {Math.round(paired.km * 0.621371)} mi away
                    {nearbyCount > 1 && <span className="cds--visually-hidden">, {paired.point.name}</span>}
                  </Tag>
                </div>
                {nearbyCount > 1 && (
                  <div className="flex">
                    <IconButton kind="ghost" size="sm" label="Previous school district" align="bottom" onClick={() => onStep(-1)}>
                      <ChevronLeft />
                    </IconButton>
                    <IconButton kind="ghost" size="sm" label="Next school district" align="bottom-right" onClick={() => onStep(1)}>
                      <ChevronRight />
                    </IconButton>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <DetailCard key={left.id} point={left} counterpart={right} headingRef={left.id === point.id ? headingRef : undefined} />
            {right && <DetailCard key={right.id} point={right} counterpart={left} headingRef={right.id === point.id ? headingRef : undefined} />}
          </div>
        </>
      )}
    </aside>
  );
}
