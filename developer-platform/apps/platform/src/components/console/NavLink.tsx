"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";
import { useEnvironment } from "./use-query";

/** Pages that an environment can filter. The first is Home. */
export const FILTERED: readonly (string | null)[] = [
  null,
  "keys",
  "usage",
  "performance",
  "requests",
];

/** Pages with no link of their own, and the one they open from. */
const PARENTS: Record<string, string> = {
  contract: "billing",
  enterprise: "billing",
  status: "help",
  retiring: "help",
  terms: "policy",
  exports: "usage",
};

/** A link between console pages, which keeps the frame around them in place.
 * It reads the page from the layout and not from the address, because English
 * addresses leave out the language that the route has. */
export function NavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const segment = useSelectedLayoutSegment();
  const page = (segment && PARENTS[segment]) || segment;
  const environment = useEnvironment();
  const last = href.split("/").at(-1) ?? "";
  const target = last === "console" ? null : last;
  const query =
    environment && FILTERED.includes(target)
      ? `?environment=${environment}`
      : "";
  return (
    <Link
      aria-current={target === page ? "page" : undefined}
      className="nav-item"
      href={`${href}${query}`}
    >
      {children}
    </Link>
  );
}
