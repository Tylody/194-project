"use client";

import { Link, Tile } from "@carbon/react";

/** Explanation, limitations, sources and disclaimer; shown on the home and map pages. */
export default function AboutBox() {
  return (
    <Tile role="region" aria-label="About this map" className="w-full !p-4">
      {/* "!" beats Carbon's unlayered heading, margin and list resets. */}
      <h2 className="!text-base !font-semibold !leading-6">Explanation</h2>
      <ul className="!mt-2 !list-disc !pl-5 !text-sm !font-normal !leading-5 !tracking-[0.16px] text-[var(--cds-text-secondary)]">
        <li>The map shows California public school districts, placed at their district offices, alongside data centers.</li>
        <li>District figures are 2025–26 adopted budget revenue.</li>
        <li>Data center figures are estimated annual electricity and water costs based on modeled usage and typical rates, not actual bills.</li>
        <li>Some data center sites are announced but not yet built.</li>
        <li>Select a data center to step through its five nearest school districts, or a school district to see its nearest data center.</li>
      </ul>
      <h2 className="!mt-4 !text-base !font-semibold !leading-6">Limitations</h2>
      <ul className="!mt-2 !list-disc !pl-5 !text-sm !font-normal !leading-5 !tracking-[0.16px] text-[var(--cds-text-secondary)]">
        <li>Data center usage is mostly modeled or proxied, not metered, and assumes full capacity all year, so costs are likely overstated.</li>
        <li>Electricity uses one statewide average industrial price (2023). It ignores differences between utilities, demand charges and negotiated rates.</li>
        <li>Water uses typical household rates by county, which may differ widely from what a data center pays.</li>
        <li>Data center figures cover only electricity and water, not construction, staffing or maintenance.</li>
        <li>Announced, unbuilt sites show estimates for planned capacity.</li>
        <li>District figures are budgeted revenue across all funds, not actual spending, so they are not a like-for-like comparison with utility costs. Some districts are combined or missing.</li>
        <li>Funding per student divides all-funds revenue by total enrollment, including some charter students whose budgets are reported separately, so it can be understated. Very small districts can show extreme values.</li>
        <li>Distances are straight lines to district offices, not to individual schools or district boundaries.</li>
      </ul>
      <h2 className="!mt-4 !text-base !font-semibold !leading-6">Sources</h2>
      <ul className="!mt-2 !list-disc !pl-5 !text-sm !font-normal !leading-5 !tracking-[0.16px] text-[var(--cds-text-secondary)]">
        <li>
          School district revenue: California Department of Education,{" "}
          <Link href="https://viewer.sacs-cde.org/" target="_blank" rel="noopener noreferrer" inline>SACS Data Viewer</Link>, 2025–26 adopted budgets.
        </li>
        <li>
          Student counts: California Department of Education,{" "}
          <Link href="https://www.cde.ca.gov/ds/ad/filesenrcensus.asp" target="_blank" rel="noopener noreferrer" inline>Census Day Enrollment</Link>, 2025–26.
        </li>
        <li>
          School district names, types and office locations:{" "}
          <Link href="https://www.cde.ca.gov/ds/si/ds/pubschls.asp" target="_blank" rel="noopener noreferrer" inline>CDE public school directory</Link>.
        </li>
        <li>
          Data center names, operators and modeled usage: a facility dataset compiled for this project.
        </li>
        <li>
          Data center building sizes where none was reported: IM3 Open Source Data Center Atlas.
        </li>
        <li>
          Data center coordinates: U.S. Census geocoder, with Nominatim as a fallback.
        </li>
        <li>
          Electricity prices:{" "}
          <Link href="https://www.eia.gov/electricity/data.php" target="_blank" rel="noopener noreferrer" inline>U.S. Energy Information Administration</Link>, California industrial
          average for 2023.
        </li>
        <li>
          County water rates: California State Water Resources Control Board,{" "}
          <Link href="https://www.waterboards.ca.gov/drinking_water/certlic/drinkingwater/needs.html" target="_blank" rel="noopener noreferrer" inline>2026 Affordability Assessment</Link>{" "}
          workbook (December 31, 2025 snapshot). Each rate is the county median monthly drinking water charge
          across community water systems, divided by the state&apos;s standard 6 hundred cubic feet (about
          16,990 liters).
        </li>
        <li>
          Water bill standard volume: California State Water Resources Control Board,{" "}
          <Link href="https://www.waterboards.ca.gov/drinking_water/certlic/drinkingwater/documents/needs/2026/2026affordabilityassessment-methodology.pdf" target="_blank" rel="noopener noreferrer" inline>2026 Affordability Assessment methodology</Link>.
        </li>
        <li>
          Water stress data in the facility dataset (not shown on this site): WRI Aqueduct.
        </li>
        <li>
          Power grid carbon data in the facility dataset (not shown on this site): EPA eGRID.
        </li>
        <li>
          California state outline: US states GeoJSON from{" "}
          <Link href="https://leafletjs.com/examples/choropleth/" target="_blank" rel="noopener noreferrer" inline>
            Leaflet&apos;s choropleth tutorial
          </Link>
          , state shapes shared by Mike Bostock.
        </li>
      </ul>
      <p className="!mt-4 !text-sm !font-normal !leading-5 !tracking-[0.16px] text-[var(--cds-text-secondary)]">
        <b className="!font-semibold">Disclaimer</b>: AI was used to assist in building this site. The
        purpose of this site is not to protest AI usage, but rather to advocate that AI buildout occurs
        equitably, and without neglecting the needs of Americans.
      </p>
    </Tile>
  );
}
