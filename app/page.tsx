import { ArrowRight } from "@carbon/icons-react";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature } from "geojson";
import Link from "next/link";
import AboutBox from "./components/AboutBox";
import Legend from "./components/Legend";
import { CATEGORIES, shapePath } from "./lib/categories";
import california from "./lib/data/california.json";
import { getPoints } from "./lib/data/points";
import { CONTACT_EMAIL, FEEDBACK_FORM_URL } from "./lib/links";
import styles from "./home.module.css";

const feature = california as Feature;
const projection = geoMercator().fitSize([400, 390], feature);
const outline = geoPath(projection)(feature) ?? "";

export default async function Home() {
  const points = await getPoints();
  const districtMarkers: string[] = [];
  const otherMarkers = [];

  for (const point of points) {
    const [x, y] = (projection([point.lng, point.lat]) ?? [0, 0]).map(Math.round);
    if (point.category === "district") {
      districtMarkers.push(shapePath("circle", x, y, 1.5));
    } else {
      otherMarkers.push({ id: point.id, x, y, ...CATEGORIES[point.category] });
    }
  }

  return (
    <main id="main-content" tabIndex={-1} className={styles.home}>
      <div className={styles.hero}>
        <header className={styles.intro}>
          <h1>California Funding Map</h1>
          <p>
            Compare estimated electricity and water costs for California data
            centers with budgeted revenue for nearby public school districts.
          </p>
          <div className={styles.action}>
            <Link href="/map" className="cds--btn cds--btn--primary">
              Explore the map
              <ArrowRight className="cds--btn__icon" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <figure className={`cds--g100 ${styles.preview}`}>
          <svg aria-hidden="true" viewBox="-20 -20 440 430">
            <path d={outline} fill="#2b3848" stroke="#61809c" />
            <path d={districtMarkers.join("")} fill="var(--cat-district)" opacity={0.8} />
            {otherMarkers.map(({ id, shape, color, x, y }) => (
              <path key={id} d={shapePath(shape, x, y, 2.75)} fill={color} stroke="#161d27" strokeWidth={0.75} />
            ))}
          </svg>
          <figcaption className={styles.caption}><Legend /></figcaption>
        </figure>
      </div>

      <div className={styles.details}>
        <section aria-label="About the map" className={styles.guide}>
          <div>
            <h2>How to read the map</h2>
            <p>
              Pick a marker or search by name to see its figures, the closest
              location it’s paired with, and the distance between them.
            </p>
          </div>
          <div>
            <h2>Where the figures come from</h2>
            <p>
              District figures are one year of budgeted revenue from 2025–26
              adopted budgets. Announced data centers are labeled in the map details.
            </p>
          </div>
          <section aria-labelledby="calculation-heading">
            <h2 id="calculation-heading">How the calculator works</h2>
            <p>
              Annual utilities are estimated electricity use at California’s
              industrial rate plus estimated water use at a county household rate.
              The electricity estimate assumes full load year-round.
            </p>
            <p>
              The calculator multiplies annual utilities by the number of years you
              enter, then adds a one-time construction cost if you enter one.
            </p>
          </section>
          <section aria-labelledby="maintenance-heading">
            <h2 id="maintenance-heading">Maintenance Note</h2>
            <p>Last updated: December 4, 2026.</p>
            <p>Our team does not plan to regularly maintain this project after Fall 2026, though corrections or occasional changes may be made.</p>
            <p>
              Questions or issues? Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="cds--link cds--link--inline">
                {CONTACT_EMAIL}
              </a>{" "}
              or use the{" "}
              <a href={FEEDBACK_FORM_URL} target="_blank" rel="noopener noreferrer" className="cds--link cds--link--inline">
                contact form
              </a>
              .
            </p>
          </section>
        </section>

        <AboutBox />
      </div>
    </main>
  );
}
