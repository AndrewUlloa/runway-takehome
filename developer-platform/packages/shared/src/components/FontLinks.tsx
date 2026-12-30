// Asks for the fonts in the page head. Every page writes its first line in
// them, but a browser finds them only once it has the styles and has laid out
// the page, which is a whole trip to the server too late.

/// <reference path="../types/font-files.d.ts" />

import sans from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2";
import mono from "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2";

export const FontLinks = () =>
  [sans, mono].map((href) => (
    <link
      as="font"
      crossOrigin="anonymous"
      href={href}
      key={href}
      rel="preload"
      type="font/woff2"
    />
  ));
