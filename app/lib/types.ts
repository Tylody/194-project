export type Category = "district" | "datacenter";

export interface FundingPoint {
  id: string;
  name: string;
  /** Secondary line under the name, e.g. district type and county. */
  subtitle?: string;
  category: Category;
  lat: number;
  lng: number;
  /** Budgeted revenue or estimated annual utility costs in US dollars. */
  funding: number;
  /** Districts only: TK-12 Census Day enrollment, including charters reported under the district. */
  students?: number;
  /** Period the figure covers, e.g. "2025-26 adopted budget". */
  period: string;
  source: string;
  /** Optional itemized costs shown in the detail panel. */
  breakdown?: CostGroup[];
}

export interface CostItem {
  label: string;
  amount: number;
}

export interface CostGroup {
  title: string;
  cadence?: "one-time" | "annual";
  items: CostItem[];
}
