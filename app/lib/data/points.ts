import type { FundingPoint } from "../types";
import { getDataCenters } from "./data-centers";
import { getDistricts } from "./districts";

export async function getPoints(): Promise<FundingPoint[]> {
  return [...getDistricts(), ...getDataCenters()];
}
