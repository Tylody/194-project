import type { FundingPoint } from "./types";

export const MAP_WIDTH = 600;
export const MAP_HEIGHT = 700;

const R_KM = 6371;
const rad = (d: number) => (d * Math.PI) / 180;

export function distanceKm(a: FundingPoint, b: FundingPoint): number {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R_KM * Math.asin(Math.sqrt(h));
}

/** How many nearby school districts a selected data center cycles through. */
export const NEARBY_SCHOOLS = 5;

/**
 * Nearest points on the "other side" of the contrast, closest first: data centers
 * pair with their nearest school districts; districts and libraries pair with the
 * single nearest data center. Equal distances are ordered alphabetically by name.
 */
export function nearestCounterparts(
  point: FundingPoint,
  all: FundingPoint[],
): { point: FundingPoint; km: number }[] {
  const isDC = point.category === "datacenter";
  return all
    .filter((p) => p.category === (isDC ? "district" : "datacenter"))
    .map((p) => ({ point: p, km: distanceKm(point, p) }))
    .sort((a, b) => a.km - b.km || a.point.name.localeCompare(b.point.name, "en"))
    .slice(0, isDC ? NEARBY_SCHOOLS : 1);
}
