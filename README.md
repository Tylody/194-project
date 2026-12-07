# California Funding Map

Compare estimated electricity and water costs for California data centers with
budgeted revenue for nearby public school districts.

You can view the project live at https://194-project.vercel.app/

Presentation: https://youtu.be/c-Kc4dFJuRg (Transcript: https://drive.google.com/file/d/1Rfo_0JydjQF2jY7BlNGbOYdAMNba0dHT/view?usp=drive_link )

## How to read the map

Pick a marker or search by name to see its figures, the closest location it’s
paired with, and the distance between them.

## Where the figures come from

District figures are one year of budgeted revenue from 2025–26 adopted budgets.
Announced data centers are labeled in the map details.

## How the estimates work

Annual utilities are estimated electricity use at California’s industrial rate
plus estimated water use at a county household rate. The electricity estimate
assumes full load year-round.

The student equivalent divides a data center’s annual utility costs by the
paired school district’s funding per student.

## Explanation

- The map shows California public school districts, placed at their district offices, alongside data centers.
- District figures are 2025–26 adopted budget revenue.
- Data center figures are estimated annual electricity and water costs based on modeled usage and typical rates, not actual bills.
- Some data center sites are announced but not yet built.
- Select a data center to step through its five nearest school districts, or a school district to see its nearest data center.

## Limitations

- Data center usage is mostly modeled or proxied, not metered, and assumes full capacity all year, so costs are likely overstated.
- Electricity uses one statewide average industrial price (2023). It ignores differences between utilities, demand charges and negotiated rates.
- Water uses typical household rates by county, which may differ widely from what a data center pays.
- Data center figures cover only electricity and water, not construction, staffing or maintenance.
- Announced, unbuilt sites show estimates for planned capacity.
- District figures are budgeted revenue across all funds, not actual spending, so they are not a like-for-like comparison with utility costs. Some districts are combined or missing.
- Funding per student divides all-funds revenue by total enrollment, including some charter students whose budgets are reported separately, so it can be understated. Very small districts can show extreme values.
- Distances are straight lines to district offices, not to individual schools or district boundaries.

## Sources

- School district revenue: California Department of Education, [SACS Data Viewer](https://viewer.sacs-cde.org/), 2025–26 adopted budgets.
- Student counts: California Department of Education, [Census Day Enrollment](https://www.cde.ca.gov/ds/ad/filesenrcensus.asp), 2025–26.
- School district names, types and office locations: [CDE public school directory](https://www.cde.ca.gov/ds/si/ds/pubschls.asp).
- Data center names, operators and modeled usage: a facility dataset compiled for this project.
- Data center building sizes where none was reported: IM3 Open Source Data Center Atlas.
- Data center coordinates: U.S. Census geocoder, with Nominatim as a fallback.
- Electricity prices: [U.S. Energy Information Administration](https://www.eia.gov/electricity/data.php), California industrial average for 2023.
- County water rates: California State Water Resources Control Board, [2026 Affordability Assessment](https://www.waterboards.ca.gov/drinking_water/certlic/drinkingwater/needs.html) workbook (December 31, 2025 snapshot). Each rate is the county median monthly drinking water charge across community water systems, divided by the state's standard 6 hundred cubic feet (about 16,990 liters).
- Water bill standard volume: California State Water Resources Control Board, [2026 Affordability Assessment methodology](https://www.waterboards.ca.gov/drinking_water/certlic/drinkingwater/documents/needs/2026/2026affordabilityassessment-methodology.pdf).
- Water stress data in the facility dataset (not shown on this site): WRI Aqueduct.
- Power grid carbon data in the facility dataset (not shown on this site): EPA eGRID.
- California state outline: US states GeoJSON from [Leaflet's choropleth tutorial](https://leafletjs.com/examples/choropleth/), state shapes shared by Mike Bostock.

## Maintenance Note

Last updated: December 4, 2026.

Our team does not plan to regularly maintain this project after Fall 2026, though
corrections or occasional changes may be made.

Questions or issues? Email Tyler Hoang at [tlh005@ucsd.edu](mailto:tlh005@ucsd.edu).

## Disclaimer

AI was used to assist in building this site. The purpose of this site is not to
protest AI usage, but rather to advocate that AI buildout occurs equitably, and
without neglecting the needs of Americans.

Developed for CSE 194 @ UCSD.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
