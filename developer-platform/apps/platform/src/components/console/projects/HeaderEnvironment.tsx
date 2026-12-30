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
  // One open request or key has nothing to filter. On other pages, the key is a
  // filter too.
  const query = useQuery();
  const one = query.has("request") || (page === "keys" && query.has("key"));
  if (!FILTERED.includes(page) || one) return null;
  return (
    <div className="header-environment">
      <EnvironmentFilter variant="header" />
    </div>
  );
});
