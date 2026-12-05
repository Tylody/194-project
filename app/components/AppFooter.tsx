"use client";

import { Link } from "@carbon/react";
import { FEEDBACK_FORM_URL } from "../lib/links";

const SOURCE_URL = "https://github.com/Tylody/194-project/";

export default function AppFooter() {
  return (
    // "!" is needed: Carbon's unlayered reset zeroes margin/padding on <footer>,
    // which otherwise beats Tailwind's layered utilities.
    <footer className="!mx-auto w-full max-w-[99rem] !px-4 !pb-8 md:!px-8">
      <p className="type-body-01 text-center text-[var(--cds-text-secondary)]">
        Developed for CSE 194 @ UCSD |{" "}
        <Link href={SOURCE_URL} size="lg" target="_blank" rel="noopener noreferrer" inline>
          Project source
        </Link>
        <br />
        Questions? Comments? Corrections?{" "}
        <Link href={FEEDBACK_FORM_URL} size="lg" target="_blank" rel="noopener noreferrer" inline>
          Submit here
        </Link>
      </p>
    </footer>
  );
}
