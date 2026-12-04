"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { select } from "d3-selection";
import "d3-transition";
import { zoom, zoomIdentity, type ZoomBehavior } from "d3-zoom";
import type { FundingPoint } from "../../lib/types";
import { MAP_HEIGHT as HEIGHT, MAP_WIDTH as WIDTH, nearestCounterparts } from "../../lib/geo";
import DetailPanel from "../DetailPanel";
import Legend from "../Legend";
import { CATEGORIES } from "../../lib/categories";
import MapPoint from "./MapPoint";
import { IconButton, Tile } from "@carbon/react";
import { ZoomIn, ZoomOut, ZoomReset } from "@carbon/icons-react";

/** Zoom factor used when a point is picked from a list. */
const FOCUS_SCALE = 6;

/** Skip zoom animations for users who ask for reduced motion (WCAG 2.3.3). */
const motionMs = (ms: number) =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms;

export default function CaliforniaMap({
  points,
  outline,
  positions,
}: {
  points: FundingPoint[];
  outline: string;
  positions: Record<string, [number, number]>;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Which of the selected point's nearby counterparts is being shown (0 = closest).
  const [nearbyIndex, setNearbyIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [t, setT] = useState({ x: 0, y: 0, k: 1 });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .translateExtent([[0, 0], [WIDTH, HEIGHT]])
      .on("zoom", (e) => setT({ x: e.transform.x, y: e.transform.y, k: e.transform.k }));
    zoomRef.current = behavior;
    select(svg).call(behavior);
    return () => {
      select(svg).on(".zoom", null);
    };
  }, []);

  const zoomBy = (factor: number) => {
    if (svgRef.current && zoomRef.current)
      select(svgRef.current).transition().duration(motionMs(200)).call(zoomRef.current.scaleBy, factor);
  };
  const resetZoom = () => {
    if (svgRef.current && zoomRef.current)
      select(svgRef.current).transition().duration(motionMs(300)).call(zoomRef.current.transform, zoomIdentity);
  };

  const hovered = points.find((p) => p.id === hoveredId) ?? null;
  const selected = points.find((p) => p.id === selectedId) ?? null;
  const nearby = useMemo(
    () => (selected ? nearestCounterparts(selected, points) : []),
    [selected, points],
  );
  const paired = nearby[nearbyIndex] ?? null;
  // The selected point keeps the enlarged marker and name label that clicking it on the map
  // shows, so picking it from a list looks the same. Hovering another point borrows the label.
  const labelled = hovered ?? selected;

  const selectPoint = (id: string | null) => {
    setSelectedId(id);
    setNearbyIndex(0);
  };
  /** Picking from a list also brings the point into view; map clicks leave the view alone. */
  const selectFromList = (id: string) => {
    selectPoint(id);
    if (!svgRef.current || !zoomRef.current) return;
    const [x, y] = positions[id];
    const k = Math.max(t.k, FOCUS_SCALE); // never zoom back out if already closer
    // Center the point, without panning past the edges of the map.
    const clamp = (v: number, size: number) => Math.min(0, Math.max(v, size - size * k));
    const view = zoomIdentity
      .translate(clamp(WIDTH / 2 - x * k, WIDTH), clamp(HEIGHT / 2 - y * k, HEIGHT))
      .scale(k);
    select(svgRef.current).transition().duration(motionMs(500)).call(zoomRef.current.transform, view);
  };
  /** Move through the nearby list, wrapping around at either end. */
  const stepNearby = (delta: number) =>
    setNearbyIndex((i) => (i + delta + nearby.length) % nearby.length);

  return (
    <div className="flex flex-col items-start gap-8 md:flex-row">
      {/* Offset by the height of the "Back to all locations" button (a small Carbon button,
          2rem) so the map starts level with the first detail card. Always applied, so the map
          doesn't move when a point is selected. "!" beats Carbon's unlayered margin reset. */}
      <div className="flex w-full flex-col gap-4 md:!mt-8 md:w-1/2 md:shrink-0">
      <Tile role="region" aria-label="Map" className="relative w-full !p-4">
        <div className="absolute right-4 top-4 z-10 flex flex-col border border-[var(--cds-border-subtle-01)] bg-[var(--cds-layer-01)]">
          <IconButton kind="ghost" size="md" label="Zoom in" align="left" onClick={() => zoomBy(1.6)}>
            <ZoomIn />
          </IconButton>
          <IconButton kind="ghost" size="md" label="Zoom out" align="left" onClick={() => zoomBy(1 / 1.6)}>
            <ZoomOut />
          </IconButton>
          <IconButton kind="ghost" size="md" label="Reset zoom" align="left" onClick={resetZoom}>
            <ZoomReset />
          </IconButton>
        </div>
        <svg
          ref={svgRef}
          role="img"
          aria-labelledby="map-title map-desc"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full max-h-[70vh] cursor-grab touch-none active:cursor-grabbing"
          onClick={() => selectPoint(null)}
        >
          <title id="map-title">Map of California funding locations</title>
          <desc id="map-desc">
            {`${points.length.toLocaleString("en-US")} locations plotted: ${Object.values(CATEGORIES)
              .map((c) => c.label)
              .join(", ")}. The same locations can be searched and selected from the lists on this page.`}
          </desc>
          <g transform={`translate(${t.x} ${t.y}) scale(${t.k})`}>
          <path d={outline} fill="var(--cds-layer-accent-01)" stroke="var(--cds-border-strong-01)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          {selected && paired && (
            <line
              x1={positions[selected.id][0]}
              y1={positions[selected.id][1]}
              x2={positions[paired.point.id][0]}
              y2={positions[paired.point.id][1]}
              stroke="var(--cds-icon-secondary)"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              strokeDasharray="4 4"
              pointerEvents="none"
            />
          )}
          {points.map((p) => {
            const [x, y] = positions[p.id];
            return (
              <MapPoint key={p.id} point={p} x={x} y={y} selected={p.id === selectedId} highlighted={p.id === paired?.point.id} scale={t.k} hovered={p.id === hoveredId || p.id === selectedId} onHover={setHoveredId} onSelect={selectPoint} />
            );
          })}
          </g>
          {labelled && <Tooltip text={labelled.name} x={positions[labelled.id][0] * t.k + t.x} y={positions[labelled.id][1] * t.k + t.y} />}
        </svg>
        <div className="mt-4 border-t border-[var(--cds-border-subtle-01)] pt-4">
          <Legend />
        </div>
      </Tile>
      <Tile role="region" aria-label="About this map" className="w-full !p-4">
        <p className="type-body-01 text-[var(--cds-text-secondary)]">
          This map shows California public school districts, placed at their district offices, alongside
          data centers. District figures are 2025–26 adopted budget revenue. Data center figures are
          estimated annual electricity and water costs based on modeled usage and typical rates, not
          actual bills, and some sites are announced but not yet built. Select a data center to step
          through its five nearest school districts, or a school district to see its nearest data center.
        </p>
      </Tile>
      </div>
      <DetailPanel point={selected} paired={paired} nearbyIndex={nearbyIndex} nearbyCount={nearby.length} onStep={stepNearby} points={points} onSelect={selectFromList} hoveredId={hoveredId} onHover={setHoveredId} onClear={() => selectPoint(null)} />
    </div>
  );
}

/** Drawn outside the zoom group, so it keeps a constant size at any zoom level. */
function Tooltip({ text, x, y }: { text: string; x: number; y: number }) {
  const w = text.length * 6.6 + 32;
  const h = 28;
  const cx = Math.min(Math.max(x, w / 2 + 2), WIDTH - w / 2 - 2);
  const top = Math.max(y - 12 - 8 - h, 2);
  return (
    <g pointerEvents="none">
      <rect x={cx - w / 2} y={top} width={w} height={h} rx={2} fill="var(--cds-background-inverse)" />
      <text x={cx} y={top + h / 2} textAnchor="middle" dominantBaseline="central" fontSize={12} fill="var(--cds-text-inverse)" letterSpacing={0.16}>
        {text}
      </text>
    </g>
  );
}
