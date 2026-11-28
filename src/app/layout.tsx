import type { Metadata } from "next";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import { themeInitScript } from "./theme";

export const metadata: Metadata = {
  title: "Cutroom",
  description:
    "An independent editing prototype for Runway's Prototype Researcher role.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{themeInitScript}</script>
      </head>
      <body>{children}</body>
    </html>
  );
}
