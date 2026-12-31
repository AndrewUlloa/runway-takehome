"use client";

import { UNCOUNTED_KEY } from "@repo/shared/content/page-views";
import { Analytics } from "@vercel/analytics/next";

/** Counts page views, except in a browser that is set to stay out of them. */
export const PageViews = () => (
  <Analytics
    beforeSend={(event) => {
      try {
        if (localStorage.getItem(UNCOUNTED_KEY) === "1") return null;
      } catch {
        // Without storage, the visit counts.
      }
      return event;
    }}
  />
);
