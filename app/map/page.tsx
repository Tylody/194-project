import { ArrowLeft } from "@carbon/icons-react";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature } from "geojson";
import type { Metadata } from "next";
import Link from "next/link";
import CaliforniaMap from "../components/map/CaliforniaMap";
import california from "../lib/data/california.json";
import { getPoints } from "../lib/data/points";
import { MAP_HEIGHT, MAP_WIDTH } from "../lib/geo";

const feature = california as Feature;
const projection = geoMercator().fitSize([MAP_WIDTH, MAP_HEIGHT], feature);
const outline = geoPath(projection)(feature) ?? "";

export const metadata: Metadata = {
  title: "Explore the Map | California Funding Map",
};

export default async function MapPage() {
  const points = await getPoints();
  // Reuse server-projected coordinates during hydration to avoid browser math differences.
  const positions = Object.fromEntries<[number, number]>(
    points.map((point) => [point.id, projection([point.lng, point.lat]) ?? [0, 0]]),
  );
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[99rem] px-4 pb-16 pt-[calc(3rem+2rem)] md:px-8">
      {/* "!" beats Carbon's unlayered margin reset. */}
      <Link href="/" className="cds--link !mb-4 gap-2">
        <ArrowLeft aria-hidden="true" />
        Return to main page
      </Link>
      <p className="type-label-01 text-[var(--cds-text-secondary)]">California funding</p>
      <h1 className="type-heading-05 mt-2 mb-8">
        Data centers vs. public school districts
      </h1>
      <CaliforniaMap points={points} outline={outline} positions={positions} />
    </main>
  );
}
