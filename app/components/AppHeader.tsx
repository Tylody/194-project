"use client";

import { Header, HeaderName, SkipToContent, Theme } from "@carbon/react";
import Image from "next/image";
import favicon from "../icon.svg";

/** Carbon UI shell header; always rendered on g100 per Carbon shell guidance. */
export default function AppHeader() {
  return (
    <Theme theme="g100">
      <Header aria-label="California Funding">
        <SkipToContent />
        {/* "CA" is written here, not passed as Carbon's prefix, so the icon (the same file as
            the favicon) can sit to its left. "!" beats Carbon's unlayered span resets. */}
        <HeaderName href="/" prefix="">
          <span className="flex items-center">
            <Image src={favicon} alt="" width={28} height={28} className="!mr-3" />
            <span className="!font-normal">CA</span>&nbsp;Funding Map
          </span>
        </HeaderName>
      </Header>
    </Theme>
  );
}
