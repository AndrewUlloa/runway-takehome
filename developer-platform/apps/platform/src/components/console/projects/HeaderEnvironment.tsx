"use client";

import { localized } from "@repo/shared/content/text";
import { useSelectedLayoutSegment } from "next/navigation";
import { EnvironmentFilter } from "../Filter";
import { FILTERED } from "../NavLink";
import { useQuery } from "../use-query";

/** On pages that an environment can filter. Phones show it with the page's own
 * filters. */
export const HeaderEnvironment = localized(function HeaderEnvironment() {
  const page = useSelectedLayoutSegment();
  // One open request has nothing to filter.
  const request = useQuery().has("request");
  if (!FILTERED.includes(page) || request) return null;
  return (
    <div className="header-environment">
      <EnvironmentFilter variant="header" />
    </div>
  );
});
