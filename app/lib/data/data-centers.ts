import { readFileSync } from "node:fs";
import path from "node:path";
import type { FundingPoint } from "../types";
import { parseCsv } from "./csv";

type Facility = { id: string; state: string; lat: number; lon: number };

function costAmount(value: string, id: string): number {
  const amount = Number(value);
  if (!value?.trim() || !Number.isSafeInteger(amount) || amount < 0) {
    throw new Error(`Invalid utility cost for ${id}: ${value}`);
  }
  return amount;
}

export function getDataCenters(): FundingPoint[] {
  const data = path.join(process.cwd(), "data");
  const { facilities } = JSON.parse(readFileSync(path.join(data, "facilities.json"), "utf8")) as {
    facilities: Facility[];
  };
  const locations = new Map(
    facilities.filter((facility) => facility.state === "California").map((facility) => [facility.id, facility]),
  );
  const costs = parseCsv(readFileSync(path.join(data, "derived/california_operating_costs.csv"), "utf8"));

  const points = costs.map((row): FundingPoint => {
    const location = locations.get(row.id);
    if (!location || !Number.isFinite(location.lat) || !Number.isFinite(location.lon)) {
      throw new Error(`Missing, invalid, or duplicate California facility location for ${row.id}`);
    }
    locations.delete(row.id);

    const electricity = costAmount(row.electricity_cost_usd, row.id);
    const water = costAmount(row.water_cost_usd, row.id);
    const announced = row.announced_unbuilt === "True";
    if (!announced && row.announced_unbuilt !== "False") {
      throw new Error(`Invalid announced status for ${row.id}`);
    }

    return {
      id: row.id,
      name: row.name,
      subtitle: [row.operator, `${row.county} County`, announced ? "Announced, unbuilt" : null]
        .filter(Boolean).join(" · "),
      category: "datacenter",
      lat: location.lat,
      lng: location.lon,
      // Use the sum of the displayed whole-dollar amounts for the calculator preset.
      funding: electricity + water,
      period: "Estimated annual electricity and water",
      source: "Facility usage model, EIA California industrial electricity prices, and county water rates",
      breakdown: [{
        title: "Estimated annual utility costs",
        cadence: "annual",
        items: [
          { label: "Electricity", amount: electricity },
          { label: "Water", amount: water },
        ],
      }],
    };
  });
  if (locations.size) throw new Error(`Missing utility costs for ${locations.size} California facilities`);
  return points;
}
