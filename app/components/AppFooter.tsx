"use client";

import { Link } from "@carbon/react";

const FEEDBACK_FORM_URL = "https://forms.gle/NnkcexmbcwHYNcm39";

export default function AppFooter() {
  return (
    // "!" is needed: Carbon's unlayered reset zeroes margin/padding on <footer>,
    // which otherwise beats Tailwind's layered utilities.
    <footer className="!mx-auto w-full max-w-[99rem] !px-4 !pb-8 md:!px-8">
      <p className="type-body-01 text-center text-[var(--cds-text-secondary)]">
        Developed for CSE 194 @ UCSD
        <br />
        Questions? Comments? Corrections?{" "}
        <Link href={FEEDBACK_FORM_URL} target="_blank" rel="noopener noreferrer" inline>
          Submit here
        </Link>
      </p>
    </footer>
  );
}
